import React from 'react';
import { View, Text } from 'react-native';

export default function ItemCard({ item }) {
  return (
    <View style={{
      borderWidth: 1,
      padding: 10,
      marginTop: 10,
      borderRadius: 5
    }}>
      <Text>Nome: {item.nome}</Text>
      <Text>Idade: {item.idade}</Text>
    </View>
  );
}