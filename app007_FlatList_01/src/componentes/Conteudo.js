// src/componentes/Conteudo.js
import React from 'react';
import { View, FlatList, Text } from 'react-native';
import dados from '../dados/paises.json';
import estilos from './estilos';

const keyExtractor = (item) => item.id;

const renderItem = ({ item }) => (
  <View style={estilos.item}>
    <Text style={estilos.itemNome}>{item.nome}</Text>
    <Text style={estilos.itemCapital}>{item.capital}</Text>
    <Text style={estilos.itemPop}>{item.populacao}</Text>
  </View>
);

const renderSeparator = () => (
  <View style={estilos.separador} />
);

const renderHeader = () => (
  <View style={estilos.cabecalhoLista}>
    <Text style={estilos.cabecalhoTexto}>Lista de Países</Text>
  </View>
);

const renderFooter = () => (
  <View style={estilos.rodapeLista}>
    <Text style={estilos.rodapeTexto}>
      Total: {dados.length} países
    </Text>
  </View>
);

export default function Conteudo() {
  return (
    <FlatList
      style={estilos.lista}
      data={dados}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ItemSeparatorComponent={renderSeparator}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      showsVerticalScrollIndicator={false}
    />
  );
}