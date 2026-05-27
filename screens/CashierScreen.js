import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useOrders } from '../services/OrdersContext';
import { colors } from '../components/Theme';

export default function CashierScreen() {
  const { cashierQueue } = useOrders();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Caisse - Totaux</Text>
      <FlatList
        data={cashierQueue}
        keyExtractor={(_, index) => `cash-${index}`}
        renderItem={({ item }) => (
          <Text style={styles.item}>Table {item.table} • Total {item.total.toFixed(2)} €</Text>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucun ticket reçu</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { color: colors.gold, fontSize: 22, fontWeight: '700', marginBottom: 12 },
  item: { backgroundColor: colors.surface, color: colors.textPrimary, padding: 12, borderRadius: 10, marginBottom: 10 },
  empty: { color: colors.textMuted }
});
