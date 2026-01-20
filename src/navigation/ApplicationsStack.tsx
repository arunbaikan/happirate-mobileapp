import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ApplicationsListScreen from '../features/applications/ApplicationsListScreen';
import ApplicationDetailScreen from '../features/applications/ApplicationDetailScreen';

const Stack = createStackNavigator();

const ApplicationsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ApplicationsList" component={ApplicationsListScreen} options={{ title: 'Applications' }} />
      <Stack.Screen name="ApplicationDetail" component={ApplicationDetailScreen} options={{ title: 'Application Details' }} />
    </Stack.Navigator>
  );
};

export default ApplicationsStack;