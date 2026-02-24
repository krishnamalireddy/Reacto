import {
  XP_PER_CORRECT,
  XP_STREAK_BONUS,
  XP_PERFECT_LEVEL,
  XP_BOSS_WIN,
  XP_DAILY_CHALLENGE_MULTIPLIER,
} from './constants';

export interface QuizResult {
  correctCount: number;
  totalCount: number;
  streakCount: number;
  isPerfect: boolean;
  isBoss: boolean;
  isDailyChallenge: boolean;
  usedDoubleXP: boolean;
}

export function calculateQuizXP(result: QuizResult): number {
  let xp = 0;

  // Base XP per correct answer
  xp += result.correctCount * XP_PER_CORRECT;

  // Streak bonus (per correct answer in a row, capped)
  const streakBonus = Math.min(result.streakCount, result.correctCount) * XP_STREAK_BONUS;
  xp += streakBonus;

  // Perfect level bonus
  if (result.isPerfect && result.totalCount > 0) {
    xp += XP_PERFECT_LEVEL;
  }

  // Boss win bonus
  if (result.isBoss && result.isPerfect) {
    xp += XP_BOSS_WIN;
  }

  // Daily challenge multiplier
  if (result.isDailyChallenge) {
    xp *= XP_DAILY_CHALLENGE_MULTIPLIER;
  }

  // Double XP power-up
  if (result.usedDoubleXP) {
    xp *= 2;
  }

  return Math.round(xp);
}
