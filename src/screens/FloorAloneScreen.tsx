import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FloorAloneView, useTileBoard } from '../tile';
import type { TileStackParamList } from '../navigation/TileNavigator';
import { tileInk } from '../theme/tileInk';
type Props = NativeStackScreenProps<TileStackParamList, 'FloorAlone'>;
export function FloorAloneScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { tiles } = useTileBoard();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
      <FloorAloneView tiles={tiles} />
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TilesList')} style={styles.link}><Text style={styles.linkLabel}>Open tiles list</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TileRecord')} style={styles.link}><Text style={styles.recordLabel}>Open tile record</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: tileInk.field },
  link: { paddingHorizontal: 20, paddingVertical: 12 },
  linkLabel: { color: tileInk.mark, fontSize: 16 },
  recordLabel: { color: tileInk.gold, fontSize: 16, fontWeight: '600' },
});
