import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import type { Rank, PowerUpType } from '../types';
import { getRankFromXP } from '../utils/rank';
import { RANK_THRESHOLDS } from '../utils/constants';

interface PowerUpState {
  remove_options: number;
  extra_time: number;
  skip: number;
  double_xp: number;
}

interface GameContextValue {
  // State
  xp: number;
  rank: Rank;
  streak: number;
  unlockedWorlds: string[];
  completedLevels: string[];
  powerUps: PowerUpState;
  lastStreakDate: string | null;

  // XP & Rank
  addXP: (amount: number, multiplier?: number) => void;
  getRankProgress: () => number;

  // Streak
  updateStreak: () => void;

  // Progression
  unlockWorld: (worldId: string) => void;
  completeLevel: (levelId: string) => void;
  isLevelCompleted: (levelId: string) => boolean;
  isWorldUnlocked: (worldId: string) => boolean;

  // Power-ups
  usePowerUp: (type: PowerUpType) => boolean;
  addPowerUp: (type: PowerUpType, count?: number) => void;
  getPowerUpCount: (type: PowerUpType) => number;

  // Reset (for testing / logout)
  resetGame: () => void;
}

const INITIAL_POWER_UPS: PowerUpState = {
  remove_options: 0,
  extra_time: 0,
  skip: 0,
  double_xp: 0,
};

const DEFAULT_WORLDS = ['world-js']; // JavaScript Island unlocked by default

const GameContext = createContext<GameContextValue | null>(null);

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastStreakDate, setLastStreakDate] = useState<string | null>(null);
  const [unlockedWorlds, setUnlockedWorlds] = useState<string[]>(DEFAULT_WORLDS);
  const [completedLevels, setCompletedLevels] = useState<string[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUpState>(INITIAL_POWER_UPS);

  const rank = useMemo(() => getRankFromXP(xp), [xp]);

  const addXP = useCallback((amount: number, multiplier = 1) => {
    setXp((prev) => prev + Math.round(amount * multiplier));
  }, []);

  const getRankProgress = useCallback(() => {
    const { min, max } = RANK_THRESHOLDS[getRankFromXP(xp)];
    const range = max === Infinity ? 1000 : max - min;
    const current = xp - min;
    return Math.min(1, Math.max(0, current / range));
  }, [xp]);

  const updateStreak = useCallback(() => {
    const today = getTodayString();

    setLastStreakDate((prev) => {
      if (!prev) {
        setStreak(1);
        return today;
      }

      const prevDate = new Date(prev);
      const todayDate = new Date(today);
      const diffDays = Math.floor(
        (todayDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 0) return prev; // Same day, no change
      if (diffDays === 1) {
        setStreak((s) => s + 1);
        return today;
      }
      setStreak(1);
      return today;
    });
  }, []);

  const unlockWorld = useCallback((worldId: string) => {
    setUnlockedWorlds((prev) =>
      prev.includes(worldId) ? prev : [...prev, worldId]
    );
  }, []);

  const completeLevel = useCallback((levelId: string) => {
    setCompletedLevels((prev) =>
      prev.includes(levelId) ? prev : [...prev, levelId]
    );
  }, []);

  const isLevelCompleted = useCallback(
    (levelId: string) => completedLevels.includes(levelId),
    [completedLevels]
  );

  const isWorldUnlocked = useCallback(
    (worldId: string) => unlockedWorlds.includes(worldId),
    [unlockedWorlds]
  );

  const usePowerUp = useCallback((type: PowerUpType): boolean => {
    let used = false;
    setPowerUps((prev) => {
      const count = prev[type];
      if (count > 0) {
        used = true;
        return { ...prev, [type]: count - 1 };
      }
      return prev;
    });
    return used;
  }, []);

  const addPowerUp = useCallback((type: PowerUpType, count = 1) => {
    setPowerUps((prev) => ({
      ...prev,
      [type]: prev[type] + count,
    }));
  }, []);

  const getPowerUpCount = useCallback(
    (type: PowerUpType) => powerUps[type],
    [powerUps]
  );

  const resetGame = useCallback(() => {
    setXp(0);
    setStreak(0);
    setLastStreakDate(null);
    setUnlockedWorlds(DEFAULT_WORLDS);
    setCompletedLevels([]);
    setPowerUps(INITIAL_POWER_UPS);
  }, []);

  const value: GameContextValue = useMemo(
    () => ({
      xp,
      rank,
      streak,
      unlockedWorlds,
      completedLevels,
      powerUps,
      lastStreakDate,
      addXP,
      getRankProgress,
      updateStreak,
      unlockWorld,
      completeLevel,
      isLevelCompleted,
      isWorldUnlocked,
      usePowerUp,
      addPowerUp,
      getPowerUpCount,
      resetGame,
    }),
    [
      xp,
      rank,
      streak,
      unlockedWorlds,
      completedLevels,
      powerUps,
      lastStreakDate,
      addXP,
      getRankProgress,
      updateStreak,
      unlockWorld,
      completeLevel,
      isLevelCompleted,
      isWorldUnlocked,
      usePowerUp,
      addPowerUp,
      getPowerUpCount,
      resetGame,
    ]
  );

  return (
    <GameContext.Provider value={value}>{children}</GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
