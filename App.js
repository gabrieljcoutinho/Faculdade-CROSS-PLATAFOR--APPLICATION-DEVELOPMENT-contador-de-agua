import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function HidratacaoApp() {
  const [copos, setCopos] = useState(0);
  const [metaAtingida, setMetaAtingida] = useState(false);

  // useEffect para monitorar a meta de 8 copos
  useEffect(() => {
    if (copos >= 8) {
      setMetaAtingida(true);
    } else {
      setMetaAtingida(false);
    }
  }, [copos]);

  const adicionarCopo = () => setCopos(copos + 1);
  const resetarContador = () => setCopos(0);

  return (
    <View style={[styles.container, metaAtingida && styles.containerMeta]}>
      <Text style={styles.titulo}>Hidrate-se! 💧</Text>
      
      <View style={styles.card}>
        <Text style={styles.contadorText}>{copos}</Text>
        <Text style={styles.subtitulo}>copos hoje</Text>
      </View>

      <View style={styles.coposContainer}>
        <Text style={styles.emojiText}>
          {"🥤".repeat(copos)}
        </Text>
      </View>

      {metaAtingida && (
        <Text style={styles.mensagemMeta}>🏆 Meta do dia atingida!</Text>
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.buttonAdd} onPress={adicionarCopo}>
          <Text style={styles.buttonText}>+ Beber Água</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonReset} onPress={resetarContador}>
          <Text style={styles.buttonText}>Resetar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  containerMeta: {
    backgroundColor: '#252525', // Fundo verde escuro ao bater a meta
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#252525',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  contadorText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#4fc3f7',
  },
  subtitulo: {
    color: '#aaa',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  coposContainer: {
    height: 60,
    marginBottom: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  emojiText: {
    fontSize: 24,
  },
  mensagemMeta: {
    color: '#c0c0c0',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 15,
  },
  buttonAdd: {
    backgroundColor: '#0288d1',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  buttonReset: {
    backgroundColor: '#c62828',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});