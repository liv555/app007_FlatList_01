// src/componentes/Cabecalho.js
import React from 'react';
import { View, Text, Image } from 'react-native';
import estilos from './estilos';

export default function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Image
        source={require('../img/paises.jpg')}
        style={estilos.cabecalhoImagem}
        resizeMode="cover"
      />
      <Text style={estilos.cabecalhoTitulo}>
        🌍 Países do Mundo
      </Text>
    </View>
  );
}