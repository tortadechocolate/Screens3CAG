import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';

export default function CadastroScreen({ navigation, setLista }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');

  function salvar() {
    if (!nome || !idade) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    if (isNaN(idade)) {
      Alert.alert("Erro", "Idade deve ser numérica!");
      return;
    }

    const novoItem = {
      nome,
      idade
    };

    setLista(prev => [...prev, novoItem]);
    navigation.goBack();
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}