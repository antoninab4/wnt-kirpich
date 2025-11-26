import express from 'express';
import {
  getPlayer,
  createPlayer,
  updatePlayer,
  deletePlayer,
} from '../controllers/playerController';

const router = express.Router();

router.get('/:player_id', getPlayer);
router.post('/', createPlayer);
router.put('/:player_id', updatePlayer);
router.delete('/:player_id', deletePlayer);

export default router;