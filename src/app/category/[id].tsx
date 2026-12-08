import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <Text style={styles.title}>{category?.name ?? 'Category not found'}</Text>
      {category && <Text>Products coming next.</Text>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 18, gap: 12, backgroundColor: '#F7F6FF' },
  title: { fontSize: 22, fontWeight: '700', color: '#231850' },
});
