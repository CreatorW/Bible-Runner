import { ASHES, BLESSED, FRIENDS, LOSS, STORM, WHY } from '../chapters/job.ts'
import { ACTION_TAPS, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const DUST: RGB[] = [[122, 104, 112], [156, 130, 122], [186, 158, 134], [206, 182, 148]]

export function jobScene({ g, calm, view, box, bands, stars, clouds, hills, tree, ground, sprite, rainfall }: Painter): Scene {
  /** Mit jedem Verlust weichen die Farben. Erst wenn Gott geredet hat, kommen sie zurück. */
  const healed = (s: State) => s.mode === 'end' ? 1 : clamp((s.dist - 24500) / 1300)
  const grief = (s: State) => clamp((s.dist - LOSS) / 5000) * (1 - healed(s))
  const storm = (s: State) => clamp((s.dist - 20800) / 1500) * (1 - healed(s))

  function altar(s: State) {
    if (s.mode !== 'title') return
    box('#8d8478', 300, 104, 60, 32)
    box('#b8aea0', 296, 98, 68, 8)
    for (let i = 0; i < s.taps; i++) box('#8d5a34', 304 + i * 18, 92, 16, 6)
    if (s.taps < ACTION_TAPS) return
    for (let i = 0; i < 6; i++) {
      const y = 84 - i * 12 - (calm ? 0 : (s.frame * 0.4) % 12)
      box(i < 2 ? '#f79a3c' : '#d9d3cc', 318 + Math.round(Math.sin(i + s.frame * 0.03)) * 4, y, 22 - i * 2, 10)
    }
  }

  /** Die Herden: Eine Tierart nach der anderen verschwindet, am Ende sind es doppelt so viele. */
  function herds(s: State) {
    const back = s.mode === 'end' || s.dist > BLESSED - 500
    for (let i = Math.floor((s.dist - 60) / 62); i * 62 < s.dist + W; i++) {
      const at = i * 62 + hash(i) * 30
      if (back ? at < 25500 : at < 480 || at > 4600 - (i % 3) * 800) continue
      sprite((['cow', 'camel', 'lamb'] as const)[i % 3 < 0 ? 0 : i % 3], at - s.dist, HORIZON - 26 - (hash(i + Math.floor(s.frame / 50)) > 0.7 && !calm ? 2 : 0))
    }
  }

  /** Das eingestürzte Haus, danach Scherben und Asche. */
  function ruins(s: State) {
    const x = 7350 - s.dist
    if (x > -200 && x < W) {
      box('#7d6456', x, HORIZON - 30, 24, 32)
      box('#8f7564', x + 24, HORIZON - 14, 70, 16)
      box('#7d6456', x + 94, HORIZON - 44, 18, 46)
      for (let i = 0; i < 5; i++) box('#5b3a2e', x + 20 + i * 15, HORIZON - 26 + (i % 3) * 6, 26, 4)
    }
    for (let i = Math.floor((s.dist - 60) / 130); i * 130 < s.dist + W; i++) {
      const at = i * 130 + hash(i) * 70
      if (at < ASHES || at > WHY + 1500) continue
      const w = 30 + hash(i + 4) * 30
      box('#8a8288', at - s.dist, HORIZON - 6, w, 8)
      box('#a59da2', at - s.dist + 6, HORIZON - 10, w - 14, 6)
    }
  }

  function friends(s: State) {
    for (const [i, who] of (['josephSlave', 'boas', 'josef'] as const).entries()) {
      const x = FRIENDS + 420 + i * 62 - s.dist
      if (x > -50 && x < W) sprite(`${who}B`, x, HORIZON - 38)
    }
  }

  /** Dunkle Wirbel und Blitze, aus denen Gott redet. Gezeigt wird er nicht. */
  function whirlwind(s: State, power: number) {
    if (!power) return
    g.globalAlpha = power * 0.8
    for (let i = 0; i < 14; i++) {
      const y = HORIZON - i * 11
      const w = 34 + i * 16
      const sway = calm ? 0 : Math.round(Math.sin(s.frame * 0.09 + i * 0.6) * 8)
      box(i & 1 ? '#5a5a7c' : '#72728f', 430 - w / 2 + sway, y, w, 9)
      box('#a3a3bd', 430 - w / 4 + sway, y, w / 3, 3)
    }
    g.globalAlpha = 1
    // Kein Blitz, wenn Bewegung stört
    if (!calm && s.frame % 170 < 6) for (let i = 0; i < 8; i++) box('#fff3c4', 300 + (i % 2) * 8 - i * 3, view.top + i * 18, 4, 18)
    if (!calm) rainfall(s.frame, power * 0.6)
  }

  return {
    pit: '#2a222c',
    back(s) {
      const [sad, wild, joy] = [grief(s), storm(s), healed(s)]
      bands(BLUE.map((color, i) => mix(mixRGB(mixRGB(color, DUST[i], sad), NIGHT[i], wild * 0.8), mixRGB(color, DAWN[i], 0.4), joy)))
      // Hiob schaut zu den Sternen (Hiob 38,31).
      if (wild > 0.5) {
        g.globalAlpha = wild
        stars(s.frame)
        g.globalAlpha = 1
      }
      clouds(s.dist, 0.8 * (1 - Math.max(sad, wild)))
      const land = (color: RGB) => mix(mixRGB(color, [128, 116, 116], sad * 0.8), [62, 60, 90], wild * 0.6)
      hills(s.dist, 1, [land([164, 178, 128]), land([134, 164, 94])])
      whirlwind(s, s.dist > STORM - 1500 ? wild : 0)
      ground(s.dist, land([146, 158, 84]), land([196, 202, 120]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 260); i * 260 < s.dist + W; i++) {
        const at = i * 260 + hash(i) * 90
        // Die Bäume verlieren ihr Laub, zum Schluss ist es wieder da.
        if (at > 560) tree(at - s.dist, 1, i, 1 - Math.max(sad, wild))
      }
      altar(s)
      herds(s)
      ruins(s)
      friends(s)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      if (s.hurt && Math.floor(s.hurt / 5) % 2) return
      sprite(`${s.dist > 9900 && s.dist < 25500 ? 'hiobAsh' : 'hiob'}${running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'}`, s.x, s.y)
    },
  }
}
