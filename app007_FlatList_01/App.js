// App.js
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Cabecalho from './src/componentes/Cabecalho';
import Conteudo from './src/componentes/Conteudo';
import Rodape from './src/componentes/Rodape';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
});