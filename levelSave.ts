export interface LevelSave {
    player_id: number;
    level_id: number;
    level_status: 'completed' | 'in_progress' | 'locked';
    score: number;
    stars: number;
}