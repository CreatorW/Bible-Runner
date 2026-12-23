import { follower, type State } from '../game.ts'
import type { Painter } from '../paint.ts'

/** Der Lichtfunke aus dem ersten und dem letzten Kapitel. `tail` sind die Farben seiner Spur. */
export const spark = ({ g, calm, box, sprite }: Painter, tail: string[]) => (s: State) => {
  const glow = 0.3 + s.taps * 0.7 / 3
  const y = s.y + 20 + (calm || s.jumping ? 0 : Math.round(Math.sin(s.frame * 0.12)) * 2)
  if (s.mode === 'run') tail.forEach((color, i) => {
    const behind = 16 + i * 13
    box(color, s.x + 14 - behind, follower(s, behind) + 29, Math.max(4, 8 - i * 2), Math.max(4, 8 - i * 2))
  })
  g.globalAlpha = glow * 0.22
  box('#fff0b0', s.x - 14, y - 14, 52, 52)
  box('#fff0b0', s.x - 6, y - 22, 36, 68)
  box('#fff0b0', s.x - 22, y - 6, 68, 36)
  g.globalAlpha = glow
  sprite('spark', s.x, y)
  g.globalAlpha = 1
}
