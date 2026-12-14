import { useSyncExternalStore } from 'react';
import { getTileSnapshot, subscribeTile } from './tileStore';
export function useTileBoard() { return useSyncExternalStore(subscribeTile, getTileSnapshot, getTileSnapshot); }
