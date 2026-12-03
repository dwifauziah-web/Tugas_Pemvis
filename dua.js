import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.angka}>Hitungan: {count}</Text>
      <View style={styles.tombolContainer}>
        <Button title="Tambah (+)" onPress={() => setCount(count + 1)} />
        <Button title="Kurang (-)" onPress={() => setCount(count - 1)} />
        <Button title="Reset" color="red" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  angka: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  tombolContainer: { flexDirection: 'row', gap: 10 },
});
