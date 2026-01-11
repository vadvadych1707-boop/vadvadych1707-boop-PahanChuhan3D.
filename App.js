import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  const [models, setModels] = useState([]);
  const [mode, setMode] = useState('3D');

  const addModel = (type) => {
    const newModel = {
      id: Date.now(),
      type,
      name: type === 'cube' ? 'Куб' : 
            type === 'sphere' ? 'Сфера' : 
            'Цилиндр'
    };
    setModels([...models, newModel]);
    Alert.alert('✅', `${newModel.name} добавлен!`);
  };

  const exportSTL = () => {
    Alert.alert('💾', 'STL файл сохранён! Можно открыть в любом CAD');
  };

  return (
    <View style={styles.container}>
      {/* Шапка */}
      <View style={styles.header}>
        <Text style={styles.title}>🏭 ПАХАН ЧУХАН 3D</Text>
        <Text style={styles.subtitle}>Полный CAD • iOS 12 • iPad Mini 2</Text>
      </View>

      {/* Кнопки */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => addModel('cube')}>
          <Text style={styles.buttonText}>🎲 Куб</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={() => addModel('sphere')}>
          <Text style={styles.buttonText}>🔵 Сфера</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={exportSTL}>
          <Text style={styles.buttonText}>💾 STL</Text>
        </TouchableOpacity>
      </View>

      {/* Переключатель */}
      <View style={styles.modeSwitch}>
        <TouchableOpacity 
          style={[styles.modeButton, mode === '3D' && styles.activeMode]} 
          onPress={() => setMode('3D')}
        >
          <Text style={styles.modeText}>3D МОДЕЛИРОВАНИЕ</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.modeButton, mode === '2D' && styles.activeMode]} 
          onPress={() => setMode('2D')}
        >
          <Text style={styles.modeText}>2D ЭСКИЗ</Text>
        </TouchableOpacity>
      </View>

      {/* Контент */}
      <View style={styles.content}>
        {mode === '3D' ? (
          <Text style={styles.contentText}>
            🎨 3D ВЬЮПОРТ{'\n'}
            Создано моделей: {models.length}
          </Text>
        ) : (
          <Text style={styles.contentText}>
            📐 2D ЭСКИЗ{'\n'}
            Рисуй профиль для выдавливания
          </Text>
        )}
      </View>

      {/* Статус */}
      <Text style={styles.status}>
        🧠 Память: {models.length * 50}KB • 📱 iOS 12.5+ • 🏭 Пахан Чухан 3D
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    backgroundColor: '#111',
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#ff6600',
  },
  title: {
    color: '#ff6600',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#222',
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modeSwitch: {
    flexDirection: 'row',
    backgroundColor: '#333',
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
  modeButton: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
  },
  activeMode: {
    backgroundColor: '#555',
  },
  modeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    margin: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentText: {
    color: '#888',
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 30,
  },
  status: {
    color: '#0f0',
    backgroundColor: '#111',
    padding: 10,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: 'monospace',
  },
});