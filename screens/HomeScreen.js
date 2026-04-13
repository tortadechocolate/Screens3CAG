import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import ItemCard from '../components/ItemCard';

export default function HomeScreen({ navigation, lista }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button
        title="Cadastrar Item"
        onPress={() => navigation.navigate('Cadastro')}
      />

      <FlatList
        data={lista}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <ItemCard item={item} />}
      />
    </View>
  );
}