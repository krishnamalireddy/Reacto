import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '../../navigation/MainStack';

type Props = NativeStackScreenProps<MainStackParamList, 'Result'>;

export function ResultScreen({ route, navigation }: Props) {
  const { score, totalQuestions, xpGained, weakTopics } = route.params;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  const handleContinue = () => {
    navigation.navigate('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Result</Text>
      <Text style={styles.score}>{percentage}%</Text>
      <Text style={styles.xp}>+{xpGained} XP</Text>
      {weakTopics.length > 0 && (
        <Text style={styles.weakTopics}>
          Review: {weakTopics.join(', ')}
        </Text>
      )}
      <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.continueButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
  },
  score: {
    color: '#6366f1',
    fontSize: 48,
    marginTop: 16,
  },
  xp: {
    color: '#22c55e',
    fontSize: 20,
    marginTop: 8,
  },
  weakTopics: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 24,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  continueButton: {
    marginTop: 40,
    backgroundColor: '#6366f1',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 12,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
