import React from 'react';
import { View, Text } from 'react-native';

export default function ProductDetails({ route }) {
  const { product } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>{product.name}</Text>
      <Text style={{ fontSize: 18, marginTop: 10 }}>${product.price}</Text>
    </View>
  );
}
