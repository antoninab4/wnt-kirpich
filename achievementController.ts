import { Request, Response } from 'express';
import dbPromise from '../config/database';
import { Achievement } from '../models/achievement';

// Получить достижение по ID
export const getAchievement = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const achievement_id = req.params.achievement_id;

    const achievement = await db.get<Achievement>('SELECT * FROM achievements WHERE achievement_id = ?', achievement_id);

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    res.json({success: true, data: achievement});
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to get achievement', error: error.message });
  }
};

// Создать новое достижение
export const createAchievement = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const { name, description, icon, points } = req.body;

    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required' });
    }

    const result = await db.run(
      'INSERT INTO achievements (name, description, icon, points) VALUES (?, ?, ?, ?)',
      name, description, icon, points
    );
    const achievement_id = result.lastID;

    const newAchievement = await db.get<Achievement>('SELECT * FROM achievements WHERE achievement_id = ?', achievement_id);

    res.status(201).json({ success: true, message: 'Achievement created successfully', data: newAchievement });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to create achievement', error: error.message });
  }
};

// Обновить достижение
export const updateAchievement = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const achievement_id = req.params.achievement_id;
    const { name, description, icon, points } = req.body;

    const achievement = await db.get<Achievement>('SELECT * FROM achievements WHERE achievement_id = ?', achievement_id);

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    await db.run(
      `UPDATE achievements SET
        name = ?,
        description = ?,
        icon = ?,
        points = ?
      WHERE achievement_id = ?`,
      name, description, icon, points, achievement_id
    );

    const updatedAchievement = await db.get<Achievement>('SELECT * FROM achievements WHERE achievement_id = ?', achievement_id);

    res.json({ success: true, message: 'Achievement updated successfully', data: updatedAchievement });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update achievement', error: error.message });
  }
};

// Удалить достижение
export const deleteAchievement = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const achievement_id = req.params.achievement_id;

    const achievement = await db.get<Achievement>('SELECT * FROM achievements WHERE achievement_id = ?', achievement_id);

    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    await db.run('DELETE FROM achievements WHERE achievement_id = ?', achievement_id);

    res.json({ success: true, message: 'Achievement deleted successfully' });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to delete achievement', error: error.message });
  }
};