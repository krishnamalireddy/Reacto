import { LEVELS } from '../data/worlds';

/**
 * Get the next level to play (first incomplete level in order)
 */
export function getNextLevel(completedLevelIds: string[]): typeof LEVELS[0] | null {
  const completedSet = new Set(completedLevelIds);
  return LEVELS.find((l) => !completedSet.has(l.id)) ?? null;
}

/**
 * Get level display name
 */
export function getLevelDisplayName(levelId: string): string {
  const match = levelId.match(/level-(js|react)-(\d+|boss)/);
  if (!match) return levelId;
  const [, world, num] = match;
  const worldName = world === 'js' ? 'JS' : 'React';
  return num === 'boss' ? `${worldName} Boss` : `${worldName} Level ${num}`;
}
