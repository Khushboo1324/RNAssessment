import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '@/data/categories';

type Props = { category: Category; onPress: (category: Category) => void };

export default function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={() => onPress(category)} style={styles.card}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, gap: 8 },
  image: { width: '100%', aspectRatio: 1.5, backgroundColor: '#EAE4FA', borderRadius: 8 },
  name: { color: '#231850', fontWeight: '700' },
});
