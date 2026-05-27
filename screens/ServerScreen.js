import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { categories, products } from '../data/mockMenu';
import ProductCard from '../components/ProductCard';
import AppButton from '../components/AppButton';
import { colors } from '../components/Theme';
import { useOrders } from '../services/OrdersContext';

export default function ServerScreen() {
  const [table, setTable] = useState('T1');
  const [activeCategory, setActiveCategory] = useState('repas');
  const [cart, setCart] = useState([]);
  const { sendOrder } = useOrders();

  const filteredProducts = useMemo(() => products.filter((p) => p.category === activeCategory), [activeCategory]);

  const addProduct = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const submitOrder = () => {
    if (!cart.length) return;
    sendOrder({ table, items: cart });
    setCart([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Prise de commande</Text>
      <View style={styles.tablesRow}>{['T1', 'T2', 'T3', 'T4'].map((t) => (
        <Pressable key={t} onPress={() => setTable(t)} style={[styles.pill, table === t && styles.pillActive]}><Text style={styles.pillText}>{t}</Text></Pressable>
      ))}</View>
      <View style={styles.tablesRow}>{categories.map((cat) => (
        <Pressable key={cat.key} onPress={() => setActiveCategory(cat.key)} style={[styles.pill, activeCategory === cat.key && styles.pillActive]}><Text style={styles.pillText}>{cat.label}</Text></Pressable>
      ))}</View>

      <FlatList data={filteredProducts} keyExtractor={(item) => item.id} renderItem={({ item }) => <ProductCard product={item} onAdd={addProduct} />} />
      <Text style={styles.cartText}>Articles: {cart.reduce((sum, i) => sum + i.quantity, 0)}</Text>
      <AppButton label="Envoyer la commande" onPress={submitOrder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 14 },
  heading: { color: colors.gold, fontSize: 22, fontWeight: '800', marginBottom: 8 },
  tablesRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10, gap: 8 },
  pill: { backgroundColor: colors.surface, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20 },
  pillActive: { borderWidth: 1, borderColor: colors.gold },
  pillText: { color: colors.textPrimary },
  cartText: { color: colors.textPrimary, marginVertical: 8 }
});
