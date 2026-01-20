import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../state/useStore';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';

const RootNavigator = () => {
  const { token, onboardingDone } = useAuthStore();

  return (
    <NavigationContainer>
      {token && onboardingDone ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;