import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useOrders } from '../services/OrdersContext';
import { colors } from '../components/Theme';

export default function KitchenScreen() {
  const { kitchenQueue } = useOrders();
  return <QueueScreen title="Cuisine" data={kitchenQueue} />;
}

function QueueScreen({ title, data }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title} - Commandes en direct</Text>
      <FlatList
        data={data}
        keyExtractor={(_, index) => `${title}-${index}`}
        renderItem={({ item }) => <Text style={styles.item}>Table {item.table} • {item.items.map((x) => `${x.name} x${x.quantity}`).join(', ')}</Text>}
        ListEmptyComponent={<Text style={styles.empty}>Aucune commande</Text>}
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
