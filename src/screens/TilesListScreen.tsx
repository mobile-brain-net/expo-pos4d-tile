import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { placeTitle, useTileBoard } from '../tile';
import type { TileStackParamList } from '../navigation/TileNavigator';
import { tileInk } from '../theme/tileInk';
type Props = NativeStackScreenProps<TileStackParamList, 'TilesList'>;
export function TilesListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { tiles } = useTileBoard();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}>
      <Text style={styles.lead}>Place and sound or cracked.</Text>
      {tiles.map((t) => (
        <View key={t.id} style={styles.row}>
          <Text style={styles.name}>{placeTitle(t.place)}</Text>
          <Text style={styles.meta}>{t.health}</Text>
        </View>
      ))}
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('FloorAlone')} style={styles.link}><Text style={styles.linkLabel}>Open floor alone</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TileRecord')} style={styles.link}><Text style={styles.recordLabel}>Open tile record</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: tileInk.field },
  lead: { color: tileInk.muted, marginBottom: 12 },
  row: { borderBottomWidth: 1, borderBottomColor: '#222218', paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between' },
  name: { color: tileInk.mark, fontWeight: '700', fontSize: 16 },
  meta: { color: tileInk.muted },
  link: { paddingVertical: 12 },
  linkLabel: { color: tileInk.mark, fontSize: 16 },
  recordLabel: { color: tileInk.gold, fontSize: 16, fontWeight: '600' },
});
