import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigator } from './RootNavigator';
import { useAuth } from '../context/AuthContext';

export function AppNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      <RootNavigator isAuthenticated={!!user} />
    </NavigationContainer>
  );
}
