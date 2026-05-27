import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './Theme';

export default function ProductCard({ product, onAdd }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price.toFixed(2)} €</Text>
      <Pressable onPress={() => onAdd(product)} style={styles.addButton}>
        <Text style={styles.addText}>+ Ajouter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 14, marginBottom: 10 },
  name: { color: colors.textPrimary, fontWeight: '600', fontSize: 16 },
  price: { color: colors.gold, marginVertical: 8, fontWeight: '700' },
  addButton: { borderColor: colors.gold, borderWidth: 1, borderRadius: 10, paddingVertical: 8 },
  addText: { color: colors.gold, textAlign: 'center', fontWeight: '700' }
});
