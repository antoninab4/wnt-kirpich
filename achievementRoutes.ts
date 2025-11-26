import express from 'express';
import {
  getAchievement,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievementController';

const router = express.Router();

router.get('/:achievement_id', getAchievement);
router.post('/', createAchievement);
router.put('/:achievement_id', updateAchievement);
router.delete('/:achievement_id', deleteAchievement);

export default router;