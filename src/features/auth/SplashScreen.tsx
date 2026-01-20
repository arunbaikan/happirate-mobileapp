import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../state/useStore';
import { getValueFor } from '../../core/services/secureStorage';

const SplashScreen = ({ navigation }: any) => {
  const { setToken, setOnboardingDone } = useAuthStore();

  React.useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await getValueFor('userToken');
        const onboardingDone = await getValueFor('onboardingDone');
        if (token) {
          setToken(token);
          if (onboardingDone) {
            setOnboardingDone(true);
          }
        } else {
          navigation.replace('Onboarding');
        }
      } catch (error) {
        // Handle error
        navigation.replace('Onboarding');
      }
    };
    checkToken();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SplashScreen;