import { Stack, useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, totalItems, totalAmount } = useCart();

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: 'My Cart' }} />
      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.heading}>Your cart is empty</Text>
          <Pressable accessibilityRole="button" style={styles.button} onPress={() => router.replace('/')}>
            <Text style={styles.buttonText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={({ product }) => product.id}
            contentContainerStyle={styles.list}
            ListHeaderComponent={<Text style={styles.heading}>{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</Text>}
            renderItem={({ item: { product, count } }) => (
              <View style={styles.row}>
                <Image source={{ uri: product.image }} style={styles.image} accessibilityLabel={product.name} />
                <View style={styles.details}>
                  <Text style={styles.name}>{product.name}</Text>
                  <Text style={styles.description}>{product.quantity}</Text>
                  <Text style={styles.description}>₹{product.price.toFixed(2)} × {count}</Text>
                </View>
                <Text style={styles.price}>₹{(product.price * count).toFixed(2)}</Text>
              </View>
            )}
          />
          <View style={styles.total}>
            <Text style={styles.heading}>Cart Total</Text>
            <Text style={styles.heading}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  list: { padding: 16, gap: 12 },
  row: { padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F0FDF4', borderRadius: 12 },
  image: { width: 60, height: 60, backgroundColor: '#E5E7EB', borderRadius: 8 },
  details: { flex: 1, gap: 3 },
  name: { color: '#17221A', fontWeight: '700' },
  description: { color: '#475569' },
  price: { color: '#166534', fontWeight: '700', flexShrink: 1 },
  heading: { color: '#17221A', fontSize: 18, fontWeight: '700' },
  total: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, padding: 16, borderTopWidth: 1, borderColor: '#D1D5DB' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 16 },
  button: { backgroundColor: '#166534', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
