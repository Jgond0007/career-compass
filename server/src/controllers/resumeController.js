import Resume from '../models/Resume.js';

// GET /api/resumes — get all resumes for the logged-in user
export async function getMyResumes(req, res, next) {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json({ count: resumes.length, resumes });
  } catch (err) {
    next(err);
  }
}

// GET /api/resumes/:id — get a single resume (must belong to the logged-in user)
export async function getResumeById(req, res, next) {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json({ resume });
  } catch (err) {
    next(err);
  }
}

// POST /api/resumes — create a new resume
export async function createResume(req, res, next) {
  try {
    const resume = await Resume.create({ ...req.body, user: req.user._id });
    res.status(201).json({ message: 'Resume saved', resume });
  } catch (err) {
    next(err);
  }
}

// PUT /api/resumes/:id — update an existing resume
export async function updateResume(req, res, next) {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json({ message: 'Resume updated', resume });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/resumes/:id
export async function deleteResume(req, res, next) {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json({ message: 'Resume deleted' });
  } catch (err) {
    next(err);
  }
}