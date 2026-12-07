import mongoose from 'mongoose';

const careerApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobPosting', required: true, index: true },
  jobTitle: { type: String, required: true, trim: true, maxlength: 140 },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  qualification: { type: String, required: true, trim: true, maxlength: 240 },
  introduction: { type: String, required: true, trim: true, maxlength: 2000 },
  cvFilename: { type: String, required: true, trim: true, maxlength: 180 },
  cvData: { type: Buffer, required: true, select: false },
  status: { type: String, enum: ['new', 'reviewing', 'shortlisted', 'closed'], default: 'new', index: true }
}, { timestamps: true });

careerApplicationSchema.index({ createdAt: -1 });

export const CareerApplication = mongoose.model('CareerApplication', careerApplicationSchema);
