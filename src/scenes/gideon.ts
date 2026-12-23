import { CAMP, CHOSEN, FEARFUL, SPRING } from '../chapters/gideon.ts'
import { W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

export function gideonScene({ g, calm, view, box, bands, stars, moon, clouds, hills, tree, ground, sprite }: Painter): Scene {
  const dark = (s: State) => clamp((s.dist - CHOSEN) / 2000)
  const evening = (s: State) => clamp((s.dist - SPRING - 4000) / 3500)

  /** Die Kelter: ein Becken im Felsen, in das die Garben kommen. */
  function winepress(s: State) {
    for (const at of s.mode === 'title' ? [210] : [210, 1560]) {
      const x = at - s.dist
      if (x < -160 || x > W) continue
      box('#8d8478', x, HORIZON - 26, 130, 40)
      box('#b8aea0', x, HORIZON - 30, 130, 6)
      box('#4a3f46', x + 12, HORIZON - 24, 106, 18)
      const sheaves = at === 210 ? s.taps : 3
      for (let i = 0; i < sheaves; i++) sprite('sheaf', x + 16 + i * 32, HORIZON - 52)
      tree(x + 150, 1, 3)
    }
  }

  /** Das Heer im Hintergrund wird immer kleiner. */
  function army(s: State) {
    if (s.dist < SPRING - 700 || s.dist > CAMP + 600) return
    for (let i = Math.floor((s.dist - 60) / 38); i * 38 < s.dist + W; i++) {
      const at = i * 38 + hash(i) * 16
      const stays = at < FEARFUL ? 1 : at < CHOSEN ? 0.4 : 0.1
      if (at < SPRING + 200 || at > CAMP - 200 || hash(i + 5) > stays) continue
      // Blasser, damit die Spielfigur vorne auffällt
      g.globalAlpha = 0.6
      sprite((['manB', 'builderB', 'israeliteB', 'masonB'] as const)[i & 3], at - s.dist, HORIZON - 40 - (calm ? 0 : Math.max(0, Math.sin(s.frame * 0.05 + i)) * 2))
      g.globalAlpha = 1
    }
  }

  /** Der Bach an der Quelle Harod. */
  function water(s: State) {
    const [x0, x1] = [Math.max(-10, 13350 - s.dist), Math.min(W + 10, CHOSEN + 300 - s.dist)]
    if (x0 >= x1) return
    box('#4a94ba', x0, HORIZON - 8, x1 - x0, 8)
    for (let i = Math.floor((s.dist + x0) / 40); i * 40 < s.dist + x1; i++) {
      const x = i * 40 - s.dist + (calm ? 0 : Math.sin(s.frame * 0.03 + i) * 6)
      if (x > x0 && x < x1 - 18) box('#a8dbe6', x, HORIZON - 6 + (i & 1) * 3, 18, 2)
    }
  }

  function camp(s: State) {
    const scroll = s.dist * 0.5
    const fleeing = s.mode === 'end'
    for (let i = Math.floor((scroll - 90) / 84); i * 84 < scroll + W; i++) {
      const at = i * 84 + hash(i) * 26
      if (at < CAMP * 0.5 + 330) continue
      const x = at - scroll
      for (let y = 0; y < 34; y += 4) box(y & 4 ? '#5e4a80' : '#6d5790', x + 32 - y, HORIZON - 36 + y, 8 + y * 2, 4)
      box('#2b2142', x + 30, HORIZON - 16, 12, 18)
      if (hash(i + 9) > 0.5) {
        const t = calm ? 0 : Math.floor(s.frame / 8 + i) % 3
        box('#e2562f', x + 76, HORIZON - 14 - t * 2, 10, 14 + t * 2)
        box('#ffd873', x + 79, HORIZON - 8 - t, 4, 8 + t)
      } else if (!fleeing) sprite('camel', x + 66, HORIZON - 30)
    }
  }

  /** Am Ziel leuchten rings um das Lager die Fackeln, und die Feinde fliehen. */
  function victory(s: State) {
    if (s.mode !== 'end') return
    for (let i = 0; i < 12; i++) {
      const x = 20 + i * 48
      sprite('torch', x, HORIZON - 62 - (i % 3) * 6)
      const away = x + (calm ? 200 : s.modeFrame * (2 + hash(i)))
      if (i % 2 === 0 && away < W) sprite(Math.floor(s.frame / 5 + i) % 2 ? 'midianA' : 'midianB', away, HORIZON - 42)
    }
  }

  return {
    pit: '#2c2434',
    back(s) {
      const night = dark(s)
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], evening(s) * 0.8), NIGHT[i], night)))
      if (night > 0.4) {
        g.globalAlpha = night
        stars(s.frame)
        moon(18)
        g.globalAlpha = 1
      }
      clouds(s.dist, 0.9 * (1 - night))
      const land = (color: RGB) => mix(color, [48, 46, 84], night * 0.72)
      hills(s.dist, 1, [land([170, 176, 128]), land([138, 160, 92])])
      camp(s)
      ground(s.dist, land([158, 150, 82]), land([206, 196, 116]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 240); i * 240 < s.dist + W; i++) {
        const at = i * 240 + hash(i) * 90
        if (at > 700 && at < SPRING + 100) tree(at - s.dist, 1, i)
      }
      water(s)
      army(s)
      winepress(s)
      victory(s)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      if (s.hurt && Math.floor(s.hurt / 5) % 2) return
      sprite(`gideon${running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'}`, s.x, s.y)
    },
  }
}
