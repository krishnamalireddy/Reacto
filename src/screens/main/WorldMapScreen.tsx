import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useGame } from '../../context/GameContext';
import { useMainStackNavigation } from '../../hooks/useMainStackNavigation';
import { WORLDS } from '../../data/worlds';
import { getLevelDisplayName } from '../../utils/levelUtils';

export function WorldMapScreen() {
  const { completedLevels, isWorldUnlocked, isLevelCompleted } = useGame();
  const stackNav = useMainStackNavigation();

  const isLevelUnlocked = (worldId: string, levelIndex: number, isBoss: boolean) => {
    if (!isWorldUnlocked(worldId)) return false;
    if (levelIndex === 0) return true;
    const world = WORLDS.find((w) => w.id === worldId);
    if (!world) return false;
    const prevLevel = world.levels[levelIndex - 1];
    return prevLevel ? isLevelCompleted(prevLevel.id) : true;
  };

  const startLevel = (worldId: string, levelId: string, questionIds: string[], isBoss: boolean) => {
    stackNav?.navigate('Quiz', {
      worldId,
      levelId,
      questionIds,
      isBoss,
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>World Map</Text>
      {WORLDS.map((world) => (
        <View key={world.id} style={styles.world}>
          <Text style={styles.worldName}>{world.name}</Text>
          <View style={styles.levels}>
            {world.levels.map((level) => {
              const unlocked = isLevelUnlocked(world.id, level.index, level.isBoss);
              const completed = isLevelCompleted(level.id);
              return (
                <TouchableOpacity
                  key={level.id}
                  style={[
                    styles.levelBtn,
                    !unlocked && styles.levelLocked,
                    completed && styles.levelCompleted,
                    level.isBoss && styles.levelBoss,
                  ]}
                  onPress={() => unlocked && startLevel(world.id, level.id, level.questionIds, level.isBoss)}
                  disabled={!unlocked}
                >
                  <Text style={styles.levelBtnText}>
                    {completed ? '✓ ' : ''}
                    {getLevelDisplayName(level.id)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  world: {
    marginBottom: 32,
  },
  worldName: {
    color: '#6366f1',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  levels: {
    gap: 12,
  },
  levelBtn: {
    backgroundColor: '#1e1e2e',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#6366f1',
  },
  levelLocked: {
    opacity: 0.5,
    borderColor: '#4b5563',
  },
  levelCompleted: {
    borderColor: '#22c55e',
    backgroundColor: '#0f1f14',
  },
  levelBoss: {
    borderColor: '#f59e0b',
    backgroundColor: '#1f1a0f',
  },
  levelBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});
