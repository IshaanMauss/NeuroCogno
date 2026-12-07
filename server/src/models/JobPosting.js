import mongoose from 'mongoose';

const jobPostingSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  type: { type: String, required: true, trim: true, maxlength: 60, default: 'Internship' },
  location: { type: String, trim: true, maxlength: 140, default: '' },
  stipend: { type: String, trim: true, maxlength: 140, default: '' },
  description: { type: String, required: true, trim: true, maxlength: 4000 },
  requirements: { type: String, trim: true, maxlength: 4000, default: '' },
  isPublished: { type: Boolean, default: true, index: true },
  isArchived: { type: Boolean, default: false, index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

jobPostingSchema.index({ isPublished: 1, isArchived: 1, createdAt: -1 });

export const JobPosting = mongoose.model('JobPosting', jobPostingSchema);

export async function seedCareerInternship() {
  if (await JobPosting.exists({})) return;
  await JobPosting.create({
    title: 'Mental Wellness Internship',
    type: 'Internship',
    location: 'Noida, India',
    description: 'Learn with the NeuroCogno team and support thoughtful mental wellness work. Apply with a short introduction and your CV; we will share the current scope and availability with shortlisted applicants.',
    requirements: 'Interest in mental health, willingness to learn, and a respectful approach to confidential work.',
    stipend: ''
  });
}
