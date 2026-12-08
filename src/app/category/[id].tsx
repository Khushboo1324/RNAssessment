import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';

import ProductCard from '@/components/ProductCard';
import { products, type Product } from '@/data/products';

function showAddPlaceholder(product: Product) {
  const message = 'Cart is coming soon.';
  if (Platform.OS === 'web') window.alert(product.name + '\n' + message);
  else Alert.alert(product.name, message);
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <Text style={styles.title}>{category?.name ?? 'Category not found'}</Text>
      {category && (
        <ScrollView contentContainerStyle={styles.products}>
          {products.filter((product) => product.categoryId === id).map((product) => (
            <ProductCard key={product.id} product={product} onAdd={showAddPlaceholder} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 18, gap: 12, backgroundColor: '#F7F6FF' },
  products: { gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#231850' },
});
