import { Canvas, Group, Line, Rect, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';
import { tileInk } from '../theme/tileInk';
import type { FloorTile } from './tileKinds';
import { placeTitle } from './tileKinds';

export function TileBoardView({ tiles, selectedId }: { tiles: readonly FloorTile[]; selectedId: string }) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = Math.round(width * 0.9);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const titleFont = matchFont({ fontFamily, fontSize: 14, fontWeight: '700' });
  const cols = 2;
  const cellW = (width - 48) / cols;
  const cellH = (height - 80) / 3;
  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={tileInk.place} />
      {tiles.map((tile, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const x = 24 + col * cellW;
        const y = 56 + row * cellH;
        const fill = tile.health === 'sound' ? tileInk.sound : tileInk.cracked;
        const selected = tile.id === selectedId;
        return (
          <Group key={tile.id}>
            <Rect x={x + 4} y={y + 4} width={cellW - 12} height={cellH - 12} color={fill} />
            {selected ? (
              <Rect x={x + 4} y={y + 4} width={cellW - 12} height={cellH - 12} color={tileInk.gold} style="stroke" strokeWidth={3} />
            ) : null}
            {tile.health === 'cracked' ? (
              <Line p1={{ x: x + 16, y: y + 20 }} p2={{ x: x + cellW - 28, y: y + cellH - 28 }} color={tileInk.crack} strokeWidth={3} />
            ) : null}
            <SkiaText x={x + 12} y={y + 28} text={placeTitle(tile.place)} color={tileInk.field} font={titleFont} />
          </Group>
        );
      })}
      <SkiaText
        x={24}
        y={36}
        text={`${tiles.filter((t) => t.health === 'cracked').length} cracked · ${tiles.filter((t) => t.health === 'sound').length} sound`}
        color={tileInk.mark}
        font={titleFont}
      />
    </Canvas>
  );
}
