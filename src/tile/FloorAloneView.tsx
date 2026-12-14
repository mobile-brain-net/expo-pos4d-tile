import { Canvas, Group, Line, Rect, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';
import { tileInk } from '../theme/tileInk';
import type { FloorTile } from './tileKinds';

export function FloorAloneView({ tiles }: { tiles: readonly FloorTile[] }) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = Math.round(width * 1.05);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const titleFont = matchFont({ fontFamily, fontSize: 16, fontWeight: '700' });
  const cellW = (width - 40) / 2;
  const cellH = (height - 60) / 3;
  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={tileInk.field} />
      {tiles.map((tile, i) => {
        const row = Math.floor(i / 2);
        const col = i % 2;
        const x = 20 + col * cellW;
        const y = 48 + row * cellH;
        return (
          <Group key={tile.id}>
            <Rect x={x + 2} y={y + 2} width={cellW - 8} height={cellH - 8} color={tile.health === 'sound' ? tileInk.sound : tileInk.cracked} />
            {tile.health === 'cracked' ? (
              <Line p1={{ x: x + 12, y: y + 14 }} p2={{ x: x + cellW - 20, y: y + cellH - 20 }} color={tileInk.crack} strokeWidth={3} />
            ) : null}
          </Group>
        );
      })}
      <SkiaText x={20} y={32} text="Floor" color={tileInk.mark} font={titleFont} />
    </Canvas>
  );
}
