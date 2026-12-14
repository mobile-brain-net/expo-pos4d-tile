import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { renderTileRecordPage, useTileBoard } from '../tile';
import { tileInk } from '../theme/tileInk';
export function TileRecordScreen() {
  const { tiles } = useTileBoard();
  return <WebView source={{ html: renderTileRecordPage(tiles) }} originWhitelist={['about:blank']} javaScriptEnabled={false} domStorageEnabled={false} setSupportMultipleWindows={false} allowFileAccess={false} onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'} style={styles.page} />;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: tileInk.field } });
