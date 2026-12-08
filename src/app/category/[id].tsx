import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { useEffect, useState } from 'react';
import { supabase } from '../../../utils/supabase';
import type { Category } from '@/types/category';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

function showAddPlaceholder(product: Product) {
  const message = 'Cart is coming soon.';
  if (Platform.OS === 'web') window.alert(product.name + '\n' + message);
  else Alert.alert(product.name, message);
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setCategory(undefined);
    setError('');
    setLoading(true);
    if (!supabase) {
      setError('Supabase is not configured.');
      setLoading(false);
      return;
    }
    void supabase.from('category').select('id,name,image').eq('id', id).maybeSingle().then((result) => {
      if (!active) return;
      if (result.error) setError(result.error.message);
      else if (result.data) setCategory({ ...result.data, id: String(result.data.id) });
      setLoading(false);
    });
    return () => { active = false; };
  }, [id]);

  const localId = categories.find((item) => item.name === category?.name)?.id;
  const categoryProducts = products.filter((product) => product.categoryId === localId);

  // Pad only the UI list, never the actual products from Supabase.
  const gridItems: { key: string; product: Product | null }[] =
    categoryProducts.map(product => ({ key: `product-${product.id}`, product }));

  if (gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-column', product: null });
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <View style={styles.catalogue}>
        {loading ? <Text style={styles.emptyText}>Loading category...</Text> : error ? <Text style={styles.emptyText}>{error}</Text> : category ? (
          <FlatList
            data={gridItems}
            keyExtractor={(item) => item.key}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.heading}>{category.name}</Text>
                <Text style={styles.description}>
                  {categoryProducts.length} products available
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <View style={styles.productWrapper}>
                {item.product && (
                  <ProductCard product={item.product} onAdd={showAddPlaceholder} />
                )}
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No products available in this category yet.
              </Text>
            }
          />
        ) : (
          <View style={styles.notFound}>
            <Text style={styles.heading}>Category not found</Text>
            <Text style={styles.description}>
              No category exists with ID: {id ?? 'unknown'}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6FF',
  },
  catalogue: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#231850',
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B7280',
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1,
    minWidth: 0,
  },
  emptyText: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
});
