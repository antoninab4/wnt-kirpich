import express from 'express';
import {
  getLevel,
  createLevel,
  updateLevel,
  deleteLevel,
} from '../controllers/levelController';

const router = express.Router();

router.get('/:level_id', getLevel);
router.post('/', createLevel);
router.put('/:level_id', updateLevel);
router.delete('/:level_id', deleteLevel);

export default router;