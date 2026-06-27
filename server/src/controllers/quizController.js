import Quiz from '../models/Quiz.js';

// POST /api/quiz — save a quiz result for the logged-in user
export async function saveQuizResult(req, res, next) {
  try {
    const { selectedTags, resultPaths } = req.body;
    const quiz = await Quiz.create({
      user: req.user._id,
      selectedTags,
      resultPaths,
    });
    res.status(201).json({ message: 'Quiz result saved', quiz });
  } catch (err) {
    next(err);
  }
}

// GET /api/quiz — get the logged-in user's past quiz results
export async function getMyQuizResults(req, res, next) {
  try {
    const results = await Quiz.find({ user: req.user._id })
      .populate('resultPaths')
      .sort({ createdAt: -1 });
    res.json({ count: results.length, results });
  } catch (err) {
    next(err);
  }
}