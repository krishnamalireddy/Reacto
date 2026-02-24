import React, { useMemo, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '../../navigation/MainStack';
import { QuizEngine } from '../../components/QuizEngine';
import { getQuestionsByIds } from '../../data/questions';
import { useGame } from '../../context/GameContext';
import { getLevelById } from '../../data/worlds';

type Props = NativeStackScreenProps<MainStackParamList, 'Quiz'>;

export function QuizScreen({ route, navigation }: Props) {
  const { worldId, levelId, questionIds, isBoss, isDailyChallenge } =
    route.params;
  const { completeLevel, unlockWorld } = useGame();

  const questions = useMemo(() => {
    const ids = questionIds?.length ? questionIds : [];
    return getQuestionsByIds(ids);
  }, [questionIds]);

  useEffect(() => {
    if (questions.length === 0) {
      navigation.goBack();
    }
  }, [questions.length, navigation]);

  const handleComplete = (result: {
    score: number;
    totalQuestions: number;
    xpGained: number;
    weakTopics: string[];
  }) => {
    completeLevel(levelId);
    // Unlock React world when JS boss is defeated
    if (levelId === 'level-js-boss') {
      unlockWorld('world-react');
    }
    navigation.replace('Result', {
      score: result.score,
      totalQuestions: result.totalQuestions,
      xpGained: result.xpGained,
      weakTopics: result.weakTopics,
      worldId,
      levelId,
    });
  };

  if (questions.length === 0) return null;

  return (
    <View style={styles.container}>
      <QuizEngine
        questions={questions}
        onComplete={handleComplete}
        isBoss={isBoss}
        isDailyChallenge={isDailyChallenge}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
});
