import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import OffersListScreen from '../features/offers/OffersListScreen';
import OfferDetailScreen from '../features/offers/OfferDetailScreen';

const Stack = createStackNavigator();

const OffersStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="OffersList" component={OffersListScreen} options={{ title: 'Offers' }} />
      <Stack.Screen name="OfferDetail" component={OfferDetailScreen} options={{ title: 'Offer Details' }} />
    </Stack.Navigator>
  );
};

export default OffersStack;