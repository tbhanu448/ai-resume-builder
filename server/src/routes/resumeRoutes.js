import express from 'express';
import {
  createResume,
  deleteResume,
  generateResumeSummary,
  getResume,
  listResumes,
  updateResume
} from '../controllers/resumeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.route('/').get(listResumes).post(createResume);
router.route('/:id').get(getResume).put(updateResume).delete(deleteResume);
router.post('/:id/generate-summary', generateResumeSummary);

export default router;
