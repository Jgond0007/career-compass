import express from 'express';
import { saveQuizResult, getMyQuizResults } from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', saveQuizResult);
router.get('/', getMyQuizResults);

export default router;