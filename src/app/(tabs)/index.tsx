import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const products = [
  { id: '1', name: 'Granola Orgánica', price: 8500, emoji: '🥣' },
  { id: '2', name: 'Mix de Frutos Secos', price: 6200, emoji: '🥜' },
  { id: '3', name: 'Barra de Cereal', price: 3500, emoji: '🍫' },
  { id: '4', name: 'Semillas de Chía', price: 4800, emoji: '🌱' },
  { id: '5', name: 'Avena Integral', price: 2900, emoji: '🥣' },
  { id: '6', name: 'Miel Pura de Abeja', price: 7200, emoji: '🍯' },
  { id: '7', name: 'Almendras Tostadas', price: 5600, emoji: '🥜' },
  { id: '8', name: 'Coco Rallado', price: 3100, emoji: '🥥' },
];

function formatPrice(price: number) {
  return `$${price.toLocaleString('es-CL')}`;
}

export default function ProductsScreen() {
  const [cart, setCart] = useState<string[]>([]);

  const toggleCart = (id: string) => {
    setCart((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Productos Saludables</Text>
        <Text style={styles.subtitle}>
          {cart.length} en tu carrito
        </Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const inCart = cart.includes(item.id);
          return (
            <View style={styles.card}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{formatPrice(item.price)}</Text>
              </View>
              <TouchableOpacity
                style={[styles.addBtn, inCart && styles.addBtnActive]}
                onPress={() => toggleCart(item.id)}
              >
                <Text style={[styles.addBtnText, inCart && styles.addBtnTextActive]}>
                  {inCart ? '✓' : '+'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#208AEF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  emoji: {
    fontSize: 32,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  price: {
    fontSize: 14,
    color: '#208AEF',
    fontWeight: '700',
    marginTop: 4,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#208AEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnActive: {
    backgroundColor: '#208AEF',
  },
  addBtnText: {
    fontSize: 20,
    color: '#208AEF',
    fontWeight: 'bold',
  },
  addBtnTextActive: {
    color: '#fff',
  },
});
