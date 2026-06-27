import express from 'express';
import {
  getCareerPaths,
  getCareerPathById,
  createCareerPath,
} from '../controllers/careerController.js';

const router = express.Router();

router.get('/', getCareerPaths);
router.get('/:id', getCareerPathById);
router.post('/', createCareerPath);

export default router;