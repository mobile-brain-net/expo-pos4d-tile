import type { FloorTile } from './tileKinds';
import { placeTitle } from './tileKinds';
export function renderTileRecordPage(tiles: readonly FloorTile[]) {
  const rows = tiles.map((t) => `<li>${placeTitle(t.place)} — ${t.health}</li>`).join('');
  return `<!doctype html><html><body style="background:#050505;color:#FFFFFF;font-family:sans-serif;padding:16px"><h1>Tile board</h1><ul>${rows}</ul></body></html>`;
}
