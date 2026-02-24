/**
 * XP and rank constants
 */

import type { Rank } from '../types';

export const XP_PER_CORRECT = 10;
export const XP_STREAK_BONUS = 5;
export const XP_PERFECT_LEVEL = 20;
export const XP_BOSS_WIN = 50;
export const XP_DAILY_CHALLENGE_MULTIPLIER = 2;

export const RANK_THRESHOLDS: Record<Rank, { min: number; max: number }> = {
  Intern: { min: 0, max: 200 },
  'Junior Dev': { min: 200, max: 600 },
  'Mid Dev': { min: 600, max: 1500 },
  'Senior Dev': { min: 1500, max: 3000 },
  'Frontend Wizard': { min: 3000, max: Infinity },
};

export const RANK_ORDER: Rank[] = [
  'Intern',
  'Junior Dev',
  'Mid Dev',
  'Senior Dev',
  'Frontend Wizard',
];
