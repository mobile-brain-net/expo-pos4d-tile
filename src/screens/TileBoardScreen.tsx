import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TileBoardView, markSoundCracked, placeTitle, replaceCrackedTile, selectFloorTile, undoTileMark, useTileBoard } from '../tile';
import type { TileStackParamList } from '../navigation/TileNavigator';
import { tileInk } from '../theme/tileInk';
type Props = NativeStackScreenProps<TileStackParamList, 'TileBoard'>;
export function TileBoardScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { tiles, selectedId } = useTileBoard();
  const selected = tiles.find((t) => t.id === selectedId);
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
      <TileBoardView tiles={tiles} selectedId={selectedId} />
      <View style={styles.content}>
        <Text style={styles.lead}>A real floor: threshold, hearth, window bay. Replace a cracked tile, or mark a sound one cracked.</Text>
        <Text style={styles.count}>{selected ? `${placeTitle(selected.place)} · ${selected.health}` : 'Pick a tile'}</Text>
        <View style={styles.row}>
          {tiles.map((t) => (
            <Pressable key={t.id} accessibilityRole="button" accessibilityLabel={`${placeTitle(t.place)} ${t.health}`} onPress={() => selectFloorTile(t.id)} style={[styles.chip, selectedId === t.id && styles.chipOn]}>
              <Text style={[styles.chipText, selectedId === t.id && styles.chipTextOn]}>{placeTitle(t.place).slice(0, 1)} · {t.health[0]}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable accessibilityRole="button" onPress={() => replaceCrackedTile()} style={styles.primary}><Text style={styles.primaryLabel}>Replace cracked tile</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => markSoundCracked()} style={styles.secondary}><Text style={styles.secondaryLabel}>Mark sound tile cracked</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => undoTileMark()} style={styles.secondary}><Text style={styles.secondaryLabel}>Take that mark back</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TilesList')} style={styles.link}><Text style={styles.linkLabel}>Open tiles list</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('FloorAlone')} style={styles.link}><Text style={styles.linkLabel}>Open floor alone</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TileRecord')} style={styles.record}><Text style={styles.recordLabel}>Open tile record</Text></Pressable>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: tileInk.field },
  content: { paddingHorizontal: 20, paddingTop: 12, gap: 10 },
  lead: { color: tileInk.muted, fontSize: 15, lineHeight: 22 },
  count: { color: tileInk.mark, fontWeight: '700', fontSize: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: tileInk.muted, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  chipOn: { backgroundColor: tileInk.gold, borderColor: tileInk.gold },
  chipText: { color: tileInk.mark },
  chipTextOn: { color: tileInk.field, fontWeight: '700' },
  primary: { backgroundColor: tileInk.gold, padding: 14, borderRadius: 10, alignItems: 'center' },
  primaryLabel: { color: tileInk.field, fontWeight: '700' },
  secondary: { borderWidth: 1, borderColor: tileInk.muted, padding: 14, borderRadius: 10, alignItems: 'center' },
  secondaryLabel: { color: tileInk.mark, fontWeight: '600' },
  link: { paddingVertical: 10 },
  linkLabel: { color: tileInk.mark, fontSize: 16 },
  record: { paddingVertical: 10 },
  recordLabel: { color: tileInk.gold, fontSize: 16, fontWeight: '600' },
});
