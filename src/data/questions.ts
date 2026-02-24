/**
 * Question bank - loads from JSON for easy editing and Firebase import
 */
import type { Question } from '../types';

import questionsData from './questions.json';

export const QUESTIONS: Question[] = questionsData as Question[];

export function getQuestionsByIds(ids: string[]): Question[] {
  const idSet = new Set(ids);
  return QUESTIONS.filter((q) => idSet.has(q.id));
}

export function getQuestionsByWorld(worldId: string): Question[] {
  return QUESTIONS.filter((q) => q.world === worldId);
}

/**
 * Get questions for a level - ensures unique questions per level
 * @param worldId - world identifier
 * @param levelIndex - 0-based level index
 * @param count - number of questions per level
 */
export function getQuestionsForLevel(
  worldId: string,
  levelIndex: number,
  count: number
): Question[] {
  const worldQuestions = getQuestionsByWorld(worldId);
  const start = (levelIndex * count) % worldQuestions.length;
  const indices: number[] = [];
  for (let i = 0; i < count; i++) {
    indices.push((start + i) % worldQuestions.length);
  }
  return indices.map((i) => worldQuestions[i]);
}
