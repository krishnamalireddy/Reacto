import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useGame } from '../../context/GameContext';
import { useMainStackNavigation } from '../../hooks/useMainStackNavigation';
import { XPBar } from '../../components/XPBar';
import { getNextLevel } from '../../utils/levelUtils';
import { getLevelById } from '../../data/worlds';

export function HomeScreen() {
  const { xp, rank, streak, completedLevels, getRankProgress } = useGame();
  const stackNav = useMainStackNavigation();
  const progress = getRankProgress();
  const nextLevel = getNextLevel(completedLevels);

  const startLevel = (levelId: string) => {
    const level = getLevelById(levelId);
    if (!level) return;
    stackNav?.navigate('Quiz', {
      worldId: level.worldId,
      levelId: level.id,
      questionIds: level.questionIds,
      isBoss: level.isBoss,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reacto</Text>
      <Text style={styles.subtitle}>Your coding adventure</Text>

      <View style={styles.stats}>
        <XPBar xp={xp} rank={rank} progress={progress} />
        <View style={styles.streakRow}>
          <Text style={styles.streakLabel}>Streak</Text>
          <Text style={styles.streakValue}>🔥 {streak} days</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.primaryBtn, !nextLevel && styles.buttonDisabled]}
          onPress={() => nextLevel && startLevel(nextLevel.id)}
          disabled={!nextLevel}
        >
          <Text style={styles.primaryBtnText}>
            {nextLevel
              ? `Continue – ${nextLevel.isBoss ? 'Boss' : `Level ${nextLevel.index + 1}`}`
              : 'All levels complete!'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Daily Challenge</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    padding: 24,
    paddingTop: 48,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 16,
    marginTop: 4,
    marginBottom: 24,
  },
  stats: {
    backgroundColor: '#12121a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#1e1e2e',
  },
  streakLabel: {
    color: '#6b7280',
    fontSize: 14,
  },
  streakValue: {
    color: '#f59e0b',
    fontSize: 16,
    fontWeight: '600',
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryBtn: {
    backgroundColor: '#1e1e2e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#9ca3af',
    fontSize: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
