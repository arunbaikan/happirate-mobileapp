import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const OffersListScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text>Offers List Screen</Text>
      <Button
        title="Go to Offer Details"
        onPress={() => navigation.navigate('OfferDetail')}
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

export default OffersListScreen;