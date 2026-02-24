import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MainStackParamList } from '../navigation/MainStack';

/**
 * Use from MainTabs screens to navigate to Quiz or Result.
 * Returns the parent stack's navigation.
 */
export function useMainStackNavigation() {
  const navigation = useNavigation();
  const parent = navigation.getParent();
  return parent as NativeStackNavigationProp<MainStackParamList> | undefined;
}
