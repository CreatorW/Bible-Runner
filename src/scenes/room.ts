import { HERO_X, W, type State } from '../game.ts'
import { HORIZON, hash, type Painter } from '../paint.ts'

/** Der große Raum oben im Haus, bei Nacht. Er beginnt bei der Strecke `at`. */
export const upperRoom = ({ g, view, box, sprite }: Painter) => (s: State, at: number) => {
  const x0 = HERO_X + at - s.dist
  if (x0 > W) return
  const from = Math.max(0, x0)
  box('#5a3f4c', from, view.top, W - from, HORIZON - view.top)
  for (let y = view.top + 10; y < HORIZON; y += 18) for (let i = Math.floor(s.dist / 90); i * 90 < s.dist + W; i++) {
    const x = i * 90 + hash(i + y) * 50 - s.dist
    if (x > from) box('#66495a', x, y, 26, 2)
  }
  box('#3f2823', from, view.top, W - from, 8)
  for (let i = 0; i < 8; i++) {
    const x = x0 + 60 + i * 210
    if (x > W || x < -60) continue
    // Fenster hoch über den Dächern
    box('#8d5a34', x, 20, 48, 40)
    box('#211a4a', x + 4, 24, 40, 32)
    box('#efe9dc', x + 12, 30, 2, 2)
    box('#efe9dc', x + 32, 34, 2, 2)
    box('#4a4270', x + 4, 48, 18, 8)
    box('#4a4270', x + 26, 44, 18, 12)
    box('#8d5a34', x + 22, 24, 4, 32)
    g.globalAlpha = 0.13
    for (const r of [44, 28]) box('#ffd98a', x + 118 - r, 44 - r, r * 2, r * 2)
    g.globalAlpha = 1
    sprite('lamp', x + 106, 34)
  }
  box('#8d5a34', x0 - 8, view.top, 12, HORIZON - view.top)
  box('#a07048', from, HORIZON, W - from, view.bottom - HORIZON)
  for (let y = HORIZON + 10; y < view.bottom; y += 14) box('#8a5d3c', from, y, W - from, 2)
}
