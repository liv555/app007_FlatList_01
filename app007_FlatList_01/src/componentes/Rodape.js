// src/componentes/Rodape.js
import React from 'react';
import { View, Text } from 'react-native';
import estilos from './estilos';

export default function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.rodapeTexto}>
        app007_FlatList_02 © 2026 - Lívia
      </Text>
    </View>
  );
}