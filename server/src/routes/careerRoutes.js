import express from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { asyncHandler } from '../utils/asyncHandler.js';
import { formLimiter } from '../middleware/rateLimiter.js';
import { JobPosting } from '../models/JobPosting.js';
import { CareerApplication } from '../models/CareerApplication.js';
import { emitAdminUpdate } from '../services/realtime.js';

export const publicCareerRoutes = express.Router();
export const adminCareerRoutes = express.Router();

const jobSchema = z.object({
  title: z.string().trim().min(3).max(140),
  type: z.string().trim().min(2).max(60),
  location: z.string().trim().max(140).default(''),
  stipend: z.string().trim().max(140).default(''),
  description: z.string().trim().min(10).max(4000),
  requirements: z.string().trim().max(4000).default(''),
  isPublished: z.boolean().default(true)
}).strict();

const applicationSchema = z.object({
  jobId: z.string().refine(mongoose.isValidObjectId),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30),
  qualification: z.string().trim().min(2).max(240),
  introduction: z.string().trim().min(10).max(2000),
  cvFilename: z.string().trim().min(1).max(180),
  cvBase64: z.string().min(20).max(5_600_000)
}).strict();

function invalid(res, parsed) {
  return res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid details' });
}

publicCareerRoutes.get('/jobs', asyncHandler(async (_req, res) => {
  const items = await JobPosting.find({ isPublished: true, isArchived: false })
    .select('-createdBy -updatedBy').sort({ createdAt: -1 }).lean();
  res.json({ items });
}));

publicCareerRoutes.post('/applications', formLimiter, asyncHandler(async (req, res) => {
  const parsed = applicationSchema.safeParse(req.body);
  if (!parsed.success) return invalid(res, parsed);
  const { cvBase64, cvFilename, ...details } = parsed.data;
  const job = await JobPosting.findOne({ _id: details.jobId, isPublished: true, isArchived: false });
  if (!job) return res.status(404).json({ message: 'This opportunity is no longer accepting applications.' });
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cvBase64) || cvBase64.length % 4 !== 0) {
    return res.status(400).json({ message: 'Please upload a valid PDF CV.' });
  }
  const cvData = Buffer.from(cvBase64, 'base64');
  if (cvData.length > 4 * 1024 * 1024 || cvData.length < 100 || cvData.subarray(0, 5).toString() !== '%PDF-') {
    return res.status(400).json({ message: 'CV must be a PDF smaller than 4 MB.' });
  }
  await CareerApplication.create({
    ...details,
    jobTitle: job.title,
    cvFilename: `${cvFilename.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.pdf$/i, '')}.pdf`,
    cvData
  });
  emitAdminUpdate('career:application', { jobId: job.id });
  res.status(201).json({ ok: true, message: 'Application received.' });
}));

adminCareerRoutes.get('/jobs', asyncHandler(async (_req, res) => {
  const items = await JobPosting.find({ isArchived: false }).sort({ createdAt: -1 }).lean();
  res.json({ items });
}));

adminCareerRoutes.post('/jobs', asyncHandler(async (req, res) => {
  const parsed = jobSchema.safeParse(req.body);
  if (!parsed.success) return invalid(res, parsed);
  const item = await JobPosting.create({ ...parsed.data, createdBy: req.user._id, updatedBy: req.user._id });
  emitAdminUpdate('career:jobs', { id: item.id });
  res.status(201).json({ item });
}));

adminCareerRoutes.patch('/jobs/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid job ID' });
  const parsed = jobSchema.safeParse(req.body);
  if (!parsed.success) return invalid(res, parsed);
  const item = await JobPosting.findOneAndUpdate(
    { _id: req.params.id, isArchived: false },
    { ...parsed.data, updatedBy: req.user._id },
    { new: true, runValidators: true }
  );
  if (!item) return res.status(404).json({ message: 'Job not found' });
  emitAdminUpdate('career:jobs', { id: item.id });
  res.json({ item });
}));

adminCareerRoutes.delete('/jobs/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid job ID' });
  const item = await JobPosting.findOneAndUpdate(
    { _id: req.params.id, isArchived: false },
    { isPublished: false, isArchived: true, updatedBy: req.user._id },
    { new: true }
  );
  if (!item) return res.status(404).json({ message: 'Job not found' });
  emitAdminUpdate('career:jobs', { id: item.id });
  res.json({ ok: true });
}));

adminCareerRoutes.get('/applications', asyncHandler(async (req, res) => {
  const parsedPage = Number.parseInt(req.query.page, 10);
  const page = Number.isFinite(parsedPage) ? Math.min(Math.max(parsedPage, 1), 10000) : 1;
  const limit = 25;
  const rows = await CareerApplication.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit + 1).lean();
  res.json({ items: rows.slice(0, limit), page, hasMore: rows.length > limit });
}));

adminCareerRoutes.patch('/applications/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID' });
  const parsed = z.object({ status: z.enum(['new', 'reviewing', 'shortlisted', 'closed']) }).strict().safeParse(req.body);
  if (!parsed.success) return invalid(res, parsed);
  const item = await CareerApplication.findByIdAndUpdate(req.params.id, parsed.data, { new: true });
  if (!item) return res.status(404).json({ message: 'Application not found' });
  res.json({ item });
}));

adminCareerRoutes.get('/applications/:id/cv', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application ID' });
  const item = await CareerApplication.findById(req.params.id).select('+cvData');
  if (!item) return res.status(404).json({ message: 'Application not found' });
  res.set('Content-Type', 'application/pdf');
  res.set('Content-Disposition', `attachment; filename="${item.cvFilename}"`);
  res.set('Cache-Control', 'private, no-store');
  res.send(item.cvData);
}));
