import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TileBoardScreen } from '../screens/TileBoardScreen';
import { TilesListScreen } from '../screens/TilesListScreen';
import { FloorAloneScreen } from '../screens/FloorAloneScreen';
import { TileRecordScreen } from '../screens/TileRecordScreen';
import { tileInk } from '../theme/tileInk';
export type TileStackParamList = { TileBoard: undefined; TilesList: undefined; FloorAlone: undefined; TileRecord: undefined };
const Stack = createNativeStackNavigator<TileStackParamList>();
const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: tileInk.field, card: tileInk.field, primary: tileInk.gold, text: tileInk.mark, border: tileInk.gold, notification: tileInk.gold } };
export function TileNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator initialRouteName="TileBoard" screenOptions={{ headerStyle: { backgroundColor: tileInk.field }, headerTintColor: tileInk.gold, headerTitleStyle: { fontWeight: '700' }, headerShadowVisible: false, contentStyle: { backgroundColor: tileInk.field } }}>
        <Stack.Screen name="TileBoard" component={TileBoardScreen} options={{ title: 'POS4D tile board' }} />
        <Stack.Screen name="TilesList" component={TilesListScreen} options={{ title: 'Tiles' }} />
        <Stack.Screen name="FloorAlone" component={FloorAloneScreen} options={{ title: 'Floor' }} />
        <Stack.Screen name="TileRecord" component={TileRecordScreen} options={{ title: 'Tile record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
