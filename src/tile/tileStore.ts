import AsyncStorage from '@react-native-async-storage/async-storage';
import { seedTiles, type FloorTile } from './tileKinds';
const KEY = 'pos4d-tile-v1';
type State = { tiles: FloorTile[]; selectedId: string };
let state: State = { tiles: seedTiles(), selectedId: 't2' };
const listeners = new Set<() => void>();
function emit() { listeners.forEach((l) => l()); }
async function persist() { await AsyncStorage.setItem(KEY, JSON.stringify(state)); }
export async function hydrateTileBoard() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<State>;
    if (Array.isArray(parsed.tiles) && parsed.tiles.length) state.tiles = parsed.tiles as FloorTile[];
    if (typeof parsed.selectedId === 'string') state.selectedId = parsed.selectedId;
  } catch {}
  emit();
}
export function getTileSnapshot(): State { return state; }
export function subscribeTile(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); }
export function selectFloorTile(id: string) {
  if (!state.tiles.some((t) => t.id === id)) return;
  state = { ...state, selectedId: id }; void persist(); emit();
}
export function replaceCrackedTile() {
  const tile = state.tiles.find((t) => t.id === state.selectedId);
  if (!tile || tile.health !== 'cracked') return;
  state = { ...state, tiles: state.tiles.map((t) => t.id === tile.id ? { ...t, health: 'sound' } : t) };
  void persist(); emit();
}
export function markSoundCracked() {
  const tile = state.tiles.find((t) => t.id === state.selectedId);
  if (!tile || tile.health !== 'sound') return;
  state = { ...state, tiles: state.tiles.map((t) => t.id === tile.id ? { ...t, health: 'cracked' } : t) };
  void persist(); emit();
}
export function undoTileMark() {
  // restore seed for selected if cracked after mark — simple flip
  const tile = state.tiles.find((t) => t.id === state.selectedId);
  if (!tile) return;
  const next = tile.health === 'cracked' ? 'sound' : 'cracked';
  state = { ...state, tiles: state.tiles.map((t) => t.id === tile.id ? { ...t, health: next as 'sound' | 'cracked' } : t) };
  void persist(); emit();
}
