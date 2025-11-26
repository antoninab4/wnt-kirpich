export interface Player {
  player_id: number;
  player_name: string;
  high_score: number;
  last_level: number;
  coins: number;
  lives: number;
  unlocked_themes: string;
  selected_theme: string;
  music_volume: number;
  sfx_volume: number;
  control_type: 'touch' | 'joystick';
  graphics_quality: 'low' | 'medium' | 'high';
}