/**
 * TypeScript interfaces and types
 * - Question, User, World, Level
 * - Navigation params
 */

export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionType =
  | 'multiple_choice'
  | 'true_false'
  | 'fill_blank'
  | 'output_prediction'
  | 'arrange_order'
  | 'spot_bug';

export interface Question {
  id: string;
  world: string;
  topic: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  code?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface Level {
  id: string;
  worldId: string;
  index: number;
  isBoss: boolean;
  questionIds: string[];
}

export interface World {
  id: string;
  name: string;
  levels: Level[];
}

export type Rank =
  | 'Intern'
  | 'Junior Dev'
  | 'Mid Dev'
  | 'Senior Dev'
  | 'Frontend Wizard';

export interface UserProgress {
  userId: string;
  xp: number;
  rank: Rank;
  streak: number;
  unlockedWorlds: string[];
  completedLevels: string[];
  lastStreakDate?: string;
}

export type PowerUpType =
  | 'remove_options'
  | 'extra_time'
  | 'skip'
  | 'double_xp';

export interface PowerUp {
  type: PowerUpType;
  count: number;
}
