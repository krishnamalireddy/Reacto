/**
 * World and level definitions
 * Questions are assigned dynamically per level to ensure variety
 */
import type { Level, World } from '../types';
import { getQuestionsByWorld, getQuestionsForLevel } from './questions';

const QUESTIONS_PER_LEVEL = 5;
const QUESTIONS_PER_BOSS = 8;

function getLevelQuestionIds(
  worldId: string,
  levelIndex: number,
  isBoss: boolean
): string[] {
  const count = isBoss ? QUESTIONS_PER_BOSS : QUESTIONS_PER_LEVEL;
  const questions = getQuestionsForLevel(worldId, levelIndex, count);
  return questions.map((q) => q.id);
}

export const LEVELS: Level[] = [
  {
    id: 'level-js-1',
    worldId: 'world-js',
    index: 0,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-js', 0, false),
  },
  {
    id: 'level-js-2',
    worldId: 'world-js',
    index: 1,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-js', 1, false),
  },
  {
    id: 'level-js-3',
    worldId: 'world-js',
    index: 2,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-js', 2, false),
  },
  {
    id: 'level-js-4',
    worldId: 'world-js',
    index: 3,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-js', 3, false),
  },
  {
    id: 'level-js-boss',
    worldId: 'world-js',
    index: 4,
    isBoss: true,
    questionIds: getLevelQuestionIds('world-js', 4, true),
  },
  {
    id: 'level-react-1',
    worldId: 'world-react',
    index: 0,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-react', 0, false),
  },
  {
    id: 'level-react-2',
    worldId: 'world-react',
    index: 1,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-react', 1, false),
  },
  {
    id: 'level-react-3',
    worldId: 'world-react',
    index: 2,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-react', 2, false),
  },
  {
    id: 'level-react-4',
    worldId: 'world-react',
    index: 3,
    isBoss: false,
    questionIds: getLevelQuestionIds('world-react', 3, false),
  },
  {
    id: 'level-react-boss',
    worldId: 'world-react',
    index: 4,
    isBoss: true,
    questionIds: getLevelQuestionIds('world-react', 4, true),
  },
];

export const WORLDS: World[] = [
  {
    id: 'world-js',
    name: 'JavaScript Island',
    levels: LEVELS.filter((l) => l.worldId === 'world-js'),
  },
  {
    id: 'world-react',
    name: 'React City',
    levels: LEVELS.filter((l) => l.worldId === 'world-react'),
  },
];

export function getLevelById(id: string): Level | undefined {
  return LEVELS.find((l) => l.id === id);
}

export function getWorldById(id: string): World | undefined {
  return WORLDS.find((w) => w.id === id);
}
