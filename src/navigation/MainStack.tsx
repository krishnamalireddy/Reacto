import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabs } from './MainTabs';
import { QuizScreen } from '../screens/game/QuizScreen';
import { ResultScreen } from '../screens/game/ResultScreen';

export type MainStackParamList = {
  MainTabs: undefined;
  Quiz: {
    worldId: string;
    levelId: string;
    questionIds: string[];
    isBoss?: boolean;
    isDailyChallenge?: boolean;
  };
  Result: {
    score: number;
    totalQuestions: number;
    xpGained: number;
    weakTopics: string[];
    worldId?: string;
    levelId?: string;
  };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0a0a0f' },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
