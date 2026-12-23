import { HORIZON, hash, type Painter } from '../paint.ts'

/** Das Felsengrab. `gap`: So weit ist der Stein zur Seite gerollt. `glow`: Licht um den Stein. */
export const tomb = ({ g, box }: Painter) => (x: number, gap: number, glow: boolean) => {
  for (let i = 0; i < 12; i++) box(i & 1 ? '#6d6072' : '#685b6e', x - 20 + Math.round(i * i * 0.6), HORIZON - i * 9 - 8, 290 - Math.round(i * i * 1.5), 10)
  for (let i = 0; i < 18; i++) box('#5a4e62', x + 40 + hash(i) * 130, HORIZON - 8 - hash(i + 30) * 80, 16, 3)
  box('#1a1424', x + 92, HORIZON - 52, 28, 54)
  const cx = x + 106 + gap
  if (glow) for (const r of [48, 42, 38]) {
    g.globalAlpha = 0.25
    box('#ffe9b0', cx - r, HORIZON - 30 - r * 0.7, r * 2, r * 1.4)
    box('#ffe9b0', cx - r * 0.7, HORIZON - 30 - r, r * 1.4, r * 2)
    g.globalAlpha = 1
  }
  for (let dy = -34; dy < 34; dy += 4) {
    const half = Math.round(Math.sqrt(34 * 34 - (dy + 2) ** 2) / 2) * 2
    box('#a396a4', cx - half, HORIZON - 30 + dy, half * 2, 4)
    box('#857888', cx + half - 8, HORIZON - 30 + dy, 8, 4)
  }
  for (const [dx, dy] of [[-14, -12], [6, 4], [-8, 14], [12, -18]]) box('#857888', cx + dx, HORIZON - 30 + dy, 8, 3)
}
