export { RANK_THRESHOLDS, RANK_ORDER } from './constants';
import type { Rank } from '../types';
import { RANK_THRESHOLDS } from './constants';

/**
 * Get rank from XP
 */
export function getRankFromXP(xp: number): Rank {
  return (Object.entries(RANK_THRESHOLDS).find(
    ([_, { min, max }]) => xp >= min && xp < max
  )?.[0] ?? 'Frontend Wizard') as Rank;
}

/**
 * Get XP progress within current rank (0-1)
 */
export function getRankProgress(xp: number): number {
  const rank = getRankFromXP(xp);
  const { min, max } = RANK_THRESHOLDS[rank];
  const range = max === Infinity ? 1000 : max - min;
  const current = xp - min;
  return Math.min(1, current / range);
}
