import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuthStore } from '../../state/useStore';
import { save } from '../../core/services/secureStorage';

const OtpScreen = () => {
  const { setToken, setOnboardingDone } = useAuthStore();

  const handleLogin = async () => {
    // In a real app, you would verify the OTP and get a token
    const fakeToken = 'fake-token';
    await save('userToken', fakeToken);
    await save('onboardingDone', 'true');
    setToken(fakeToken);
    setOnboardingDone(true);
  };

  return (
    <View style={styles.container}>
      <Text>OTP Screen</Text>
      <Button title="Login" onPress={handleLogin} />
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

export default OtpScreen;