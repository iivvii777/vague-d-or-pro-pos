import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './Theme';

export default function AppButton({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.gold,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6
  },
  text: { color: '#111', fontWeight: '700', textAlign: 'center' }
});
