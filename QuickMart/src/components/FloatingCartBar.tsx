import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function FloatingCartBar() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  return (
    <Pressable accessibilityRole="button" onPress={() => router.push('/cart')} style={styles.bar}>
      <View>
        <Text style={styles.text}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text>
        <Text style={styles.text}>₹{totalAmount.toFixed(2)}</Text>
      </View>
      <Text style={styles.text}>View Cart ›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#166534',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  text: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
