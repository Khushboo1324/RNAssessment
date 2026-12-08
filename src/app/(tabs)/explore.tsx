import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Explore</Text>
      <Text>Find stationery, study gear and hostel essentials from the Home tab.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 12, backgroundColor: '#F7F6FF' },
  title: { fontWeight: '700', fontSize: 24, color: '#231850' },
});
