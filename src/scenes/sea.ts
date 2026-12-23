import { HERO_X, W, type State } from '../game.ts'
import { HORIZON, hash, mix, type Painter } from '../paint.ts'

/** Wasser für Fahrten im Boot. `rough` ist der Seegang von 0 bis 1. */
export function sea({ calm, view, box }: Painter) {
  /** Wasser von `top` abwärts, mit mehr Seegang bei `rough`. */
  function water(s: State, top: number, bottom: number, rough: number) {
    box(mix([84, 156, 190], [42, 66, 104], rough), 0, top, W, bottom - top)
    const t = calm ? 0 : s.frame
    for (let i = 0; i < 26; i++) {
      const y = top + 4 + hash(i) * (bottom - top - 6)
      const x = (((hash(i + 40) * 700 - s.dist * 0.5 - t * (0.2 + rough)) % 700) + 700) % 700 - 60
      box(mix([176, 220, 230], [110, 140, 176], rough), x, y, 14 + (i % 4) * 8, 2)
    }
  }

  /** Die Wasserfläche, über die das Boot fährt */
  function lake(s: State, from: number, to: number, rough: number) {
    const x0 = Math.max(0, HERO_X + from + 50 - s.dist)
    const x1 = Math.min(W, HERO_X + to + 40 - s.dist)
    if (x0 >= W || x1 <= 0) return
    const t = calm ? 0 : s.frame
    box(mix([58, 128, 170], [34, 56, 96], rough), x0, HORIZON, x1 - x0, view.bottom - HORIZON)
    for (let x = x0; x < x1; x += 8) {
      const h = Math.round(((Math.sin((x + s.dist + t) * 0.05) + 1) * (1 + rough * 4)) / 2) * 2
      box(mix([58, 128, 170], [34, 56, 96], rough), x, HORIZON - h, 8, h + 2)
      box(mix([186, 226, 234], [130, 160, 190], rough), x, HORIZON - h, 8, 2)
    }
    for (let row = 0, y = HORIZON + 14; y < view.bottom; row++, y += 12) for (let i = Math.floor(s.dist / 60); i * 60 < s.dist + W; i++) {
      const x = i * 60 + (row & 1) * 30 + hash(i + row) * 14 - s.dist
      if (x > x0 && x < x1 - 20) box(mix([98, 164, 196], [60, 88, 130], rough), x, y, 20, 2)
    }
  }
  return { water, lake }
}
