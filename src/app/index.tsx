import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.location}>North Campus</Text>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <View style={styles.search}>
          <TextInput
            style={styles.input}
            placeholder="Search stationery, snacks and study gear"
            placeholderTextColor="#5F5678"
            accessibilityLabel="Search products"
          />
        </View>
        <Text style={styles.title}>Shop by Category</Text>
        <Text style={styles.body}>Find everyday supplies for classes and hostel life.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F6FF' },
  content: { padding: 18, gap: 12 },
  header: { backgroundColor: '#33236B', padding: 18, borderRadius: 16, gap: 10 },
  brandRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  brand: { fontSize: 22, color: '#FFFFFF', fontWeight: '800' },
  location: { color: '#DDD3FF', fontWeight: '600' },
  tagline: { fontSize: 17, color: '#FFFFFF' },
  search: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#D8D0EF', flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, padding: 12, color: '#231850' },
  clear: { padding: 12 },
  action: { color: '#493290', fontWeight: '700' },
  title: { color: '#231850', fontSize: 20, fontWeight: '800', marginTop: 6 },
  body: { color: '#51486B' },
  error: { color: '#9D174D' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, marginHorizontal: -5 },
  cell: { width: '50%', paddingHorizontal: 5 },
});
