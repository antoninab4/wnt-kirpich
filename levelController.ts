import { Request, Response } from 'express';
import dbPromise from '../config/database';
import { Level } from '../models/level';

// Получить уровень по ID
export const getLevel = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const level_id = req.params.level_id;

    const level = await db.get<Level>('SELECT * FROM levels WHERE level_id = ?', level_id);

    if (!level) {
      return res.status(404).json({ message: 'Level not found' });
    }

    res.json({success: true, data: level});
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to get level', error: error.message });
  }
};

// Создать новый уровень
export const createLevel = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const { level_data } = req.body;

    if (!level_data) {
      return res.status(400).json({ message: 'Level data is required' });
    }

    const result = await db.run('INSERT INTO levels (level_data) VALUES (?)', level_data);
    const level_id = result.lastID;

    const newLevel = await db.get<Level>('SELECT * FROM levels WHERE level_id = ?', level_id);

    res.status(201).json({ success: true, message: 'Level created successfully', data: newLevel });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to create level', error: error.message });
  }
};

// Обновить уровень
export const updateLevel = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const level_id = req.params.level_id;
    const { level_data } = req.body;

    const level = await db.get<Level>('SELECT * FROM levels WHERE level_id = ?', level_id);

    if (!level) {
      return res.status(404).json({ message: 'Level not found' });
    }

    await db.run(
      `UPDATE levels SET
        level_data = ?
      WHERE level_id = ?`,
      level_data, level_id
    );

    const updatedLevel = await db.get<Level>('SELECT * FROM levels WHERE level_id = ?', level_id);

    res.json({ success: true, message: 'Level updated successfully', data: updatedLevel });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update level', error: error.message });
  }
};

// Удалить уровень
export const deleteLevel = async (req: Request, res: Response) => {
  try {
    const db = await dbPromise;
    const level_id = req.params.level_id;

    const level = await db.get<Level>('SELECT * FROM levels WHERE level_id = ?', level_id);

    if (!level) {
      return res.status(404).json({ message: 'Level not found' });
    }

    await db.run('DELETE FROM levels WHERE level_id = ?', level_id);

    res.json({ success: true, message: 'Level deleted successfully' });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to delete level', error: error.message });
  }
};