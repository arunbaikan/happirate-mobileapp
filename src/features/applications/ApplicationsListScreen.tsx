import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const ApplicationsListScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text>Applications List Screen</Text>
      <Button
        title="Go to Application Details"
        onPress={() => navigation.navigate('ApplicationDetail')}
      />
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

export default ApplicationsListScreen;