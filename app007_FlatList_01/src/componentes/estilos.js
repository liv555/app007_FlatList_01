// src/componentes/estilos.js
import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  cabecalho: {
    backgroundColor: '#2c3e50',
    padding: 14,
    alignItems: 'center',
  },
  cabecalhoImagem: {
    width: 120,
    height: 80,
    borderRadius: 10,
    marginBottom: 10,
  },
  cabecalhoTitulo: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  lista: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalhoLista: {
    backgroundColor: '#34495e',
    padding: 8,
    paddingHorizontal: 16,
  },
  cabecalhoTexto: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  item: {
    backgroundColor: 'white',
    margin: 4,
    marginHorizontal: 8,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemNome: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2c3e50',
  },
  itemCapital: {
    fontSize: 11,
    color: '#7f8c8d',
    marginTop: 2,
  },
  itemPop: {
    fontSize: 11,
    color: '#95a5a6',
    marginLeft: 'auto',
  },
  separador: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginHorizontal: 8,
  },
  rodapeLista: {
    backgroundColor: '#34495e',
    margin: 8,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  rodapeTexto: {
    color: 'white',
    fontSize: 12,
  },
  rodape: {
    backgroundColor: '#2c3e50',
    padding: 10,
    alignItems: 'center',
  },
});

export default estilos;