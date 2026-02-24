import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface XPBarProps {
  xp: number;
  rank: string;
  progress: number; // 0-1
}

export function XPBar({ xp, rank, progress }: XPBarProps) {
  const pct = Math.min(1, Math.max(0, progress));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.rank}>{rank}</Text>
        <Text style={styles.xp}>{xp} XP</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { flex: pct }]} />
        <View style={{ flex: 1 - pct }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  rank: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
  xp: {
    color: '#9ca3af',
    fontSize: 14,
  },
  track: {
    height: 8,
    flexDirection: 'row',
    backgroundColor: '#1e1e2e',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
});
