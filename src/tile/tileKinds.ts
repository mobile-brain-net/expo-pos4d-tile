export type TilePlace = 'threshold' | 'hearth' | 'window bay';
export type TileHealth = 'sound' | 'cracked';
export type FloorTile = { id: string; place: TilePlace; health: TileHealth };

export function placeTitle(p: TilePlace): string {
  if (p === 'threshold') return 'Threshold';
  if (p === 'hearth') return 'Hearth';
  return 'Window bay';
}

export function seedTiles(): FloorTile[] {
  return [
    { id: 't1', place: 'threshold', health: 'sound' },
    { id: 't2', place: 'threshold', health: 'cracked' },
    { id: 't3', place: 'hearth', health: 'sound' },
    { id: 't4', place: 'hearth', health: 'cracked' },
    { id: 't5', place: 'window bay', health: 'sound' },
    { id: 't6', place: 'window bay', health: 'cracked' },
  ];
}
