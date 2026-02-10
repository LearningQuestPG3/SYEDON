export enum GameState {
  PROFILE_SETUP = 'PROFILE_SETUP',
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  QUESTION = 'QUESTION',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER',
  TEACHER_LOGIN = 'TEACHER_LOGIN',
  TEACHER_DASHBOARD = 'TEACHER_DASHBOARD'
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface LevelData {
  id: number;
  title: string;
  description: string;
  tp: string; // Tahap Penguasaan
  map: string[];
  questions: Question[];
}

export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Player extends GameObject {
  vx: number;
  vy: number;
  isJumping: boolean;
  facingRight: boolean;
  jumpCount: number; // For triple jump feature
  lives: number;
  invulnerableTimer: number;
}

export interface Enemy extends GameObject {
  vx: number;
  vy: number;
}

export interface Block extends GameObject {
  type: 'solid' | 'question' | 'goal' | 'moving';
  questionId?: string;
  isActive: boolean; // For question blocks, if they have been answered
  vx?: number;       // For moving platforms
  startX?: number;   // Original X position for moving platforms
}

export interface PlayerProfile {
  name: string;
  className: string;
  characterId: string;
}

export interface CharacterOption {
  id: string;
  name: string;
  emoji: string;
  svg: string; // Realistic Chibi Animal Graphic
  color: string;
}

export interface AnswerHistory {
  question: string;
  isCorrect: boolean;
}

export interface LeaderboardEntry {
  name: string;
  className: string;
  levelId: number;
  score: number;
  date: string;
}
