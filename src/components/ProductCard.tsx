import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/types/product';

type Props = { product: Product; onAdd: (product: Product) => void };

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
      <Text style={styles.pack}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.name}>₹{product.price.toFixed(2)}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={'Add ' + product.name} onPress={() => onAdd(product)} style={styles.button}>
          <Text style={styles.buttonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, gap: 8 },
  image: { width: '100%', aspectRatio: 1.3, backgroundColor: '#EAE4FA', borderRadius: 8 },
  name: { color: '#231850', fontWeight: '700' },
  pack: { color: '#51486B' },
  footer: { marginTop: 'auto', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  button: { backgroundColor: '#493290', padding: 8, borderRadius: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
