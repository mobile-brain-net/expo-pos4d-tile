import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { hydrateTileBoard } from './src/tile/tileStore';
import { TileNavigator } from './src/navigation/TileNavigator';
import { tileInk } from './src/theme/tileInk';
export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => { let live = true; hydrateTileBoard().finally(() => { if (live) setOpen(true); }); return () => { live = false; }; }, []);
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? <TileNavigator /> : <View style={styles.boot}><ActivityIndicator color={tileInk.gold} /></View>}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: tileInk.field }, boot: { flex: 1, backgroundColor: tileInk.field, alignItems: 'center', justifyContent: 'center' } });
