import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuthStore } from '../../state/useStore';
import { deleteItem } from '../../core/services/secureStorage';

const ProfileScreen = ({ navigation }: any) => {
  const { setToken, setOnboardingDone } = useAuthStore();

  const handleLogout = async () => {
    await deleteItem('userToken');
    await deleteItem('onboardingDone');
    setToken(null);
    setOnboardingDone(false);
  };

  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>
      <Button
        title="Go to Edit Profile"
        onPress={() => navigation.navigate('EditProfile')}
      />
      <Button title="Logout" onPress={handleLogout} />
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

export default ProfileScreen;