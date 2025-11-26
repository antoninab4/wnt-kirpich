import { Request, Response } from 'express';
import dbPromise from '../config/database';
import { Player } from '../models/player';

// Получить информацию об игроке по ID
export const getPlayer = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const player_id = req.params.player_id;

    const player = await db.get<Player>('SELECT * FROM players WHERE player_id = ?', player_id);

    if (!player) {
      return res.status(404).json({ message: 'Player not found' });
    }

    res.json({success: true, data: player});
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to get player', error: error.message });
  }
};

// Создать нового игрока
export const createPlayer = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const { player_name } = req.body;

    if (!player_name) {
      return res.status(400).json({ message: 'Player name is required' });
    }

    const result = await db.run('INSERT INTO players (player_name) VALUES (?)', player_name);
    const player_id = result.lastID;

    const newPlayer = await db.get<Player>('SELECT * FROM players WHERE player_id = ?', player_id);

    res.status(201).json({ success: true, message: 'Player created successfully', data: newPlayer });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to create player', error: error.message });
  }
};

// Обновить информацию об игроке
export const updatePlayer = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const player_id = req.params.player_id;
    const { player_name, high_score, last_level, coins, lives, unlocked_themes, selected_theme, music_volume, sfx_volume, control_type, graphics_quality } = req.body;

    const player = await db.get<Player>('SELECT * FROM players WHERE player_id = ?', player_id);

    if (!player) {
      return res.status(404).json({ message: 'Player not found' });
    }

    await db.run(
      `UPDATE players SET
        player_name = ?,
        high_score = ?,
        last_level = ?,
        coins = ?,
        lives = ?,
        unlocked_themes = ?,
        selected_theme = ?,
        music_volume = ?,
        sfx_volume = ?,
        control_type = ?,
        graphics_quality = ?
      WHERE player_id = ?`,
      player_name, high_score, last_level, coins, lives, unlocked_themes, selected_theme, music_volume, sfx_volume, control_type, graphics_quality, player_id
    );

    const updatedPlayer = await db.get<Player>('SELECT * FROM players WHERE player_id = ?', player_id);

    res.json({ success: true, message: 'Player updated successfully', data: updatedPlayer });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update player', error: error.message });
  }
};

// Удалить игрока
export const deletePlayer = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const player_id = req.params.player_id;

    const player = await db.get<Player>('SELECT * FROM players WHERE player_id = ?', player_id);

    if (!player) {
      return res.status(404).json({ message: 'Player not found' });
    }

    await db.run('DELETE FROM players WHERE player_id = ?', player_id);

    res.json({ success: true, message: 'Player deleted successfully' });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to delete player', error: error.message });
  }
};