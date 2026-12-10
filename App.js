import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.title}>Hello, React Native!</Text>
        <Text style={styles.counterLabel}>Counter</Text>
        <Text style={styles.counter}>{count}</Text>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Increase counter"
          style={styles.button}
          onPress={() => setCount((currentCount) => currentCount + 1)}
        >
          <Text style={styles.buttonText}>Tap to increase</Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Reset counter"
          style={styles.resetButton}
          onPress={() => setCount(0)}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#1C1C1E',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 32,
  },
  counterLabel: {
    color: '#636366',
    fontSize: 16,
    marginBottom: 8,
  },
  counter: {
    color: '#1C1C1E',
    fontSize: 64,
    fontWeight: '700',
    marginBottom: 28,
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 16,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
  resetButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 12,
  },
  resetButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});