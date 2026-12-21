import { FIELD_END, GATE } from '../chapters/fall.ts'
import { ACTION_TAPS, GROUND, W, follower, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const DUST: RGB[] = [[112, 104, 128], [146, 130, 142], [178, 158, 150], [204, 186, 160]]
/** Bildschirm-x des Gartentors, wenn die Welt dort anhält. */
const GATE_X = 330

export function fallScene({ g, calm, box, bands, clouds, hills, tree, ground, sprite }: Painter): Scene {
  function plants(s: State) {
    for (let i = Math.floor((s.dist - 60) / 74); i * 74 < s.dist + W; i++) {
      const at = i * 74 + hash(i) * 30
      const x = at - s.dist
      // Der Baum mit der Schlange braucht Platz, und am Tor steht die Hecke.
      if ((at > 250 && at < 440) || (at > GATE + GATE_X - 60 && at < GATE + GATE_X + 130)) continue
      const outside = at > GATE + GATE_X
      const alive = outside ? 0 : clamp(1.15 - at / 15000)
      if (hash(i + 50) > (outside ? 0.75 : 0.45)) tree(x, 1, i, Math.min(1, alive))
      else if (hash(i + 70) < alive) {
        const color = ['#f2708a', '#ffd257', '#ffffff', '#b98ae0'][i & 3]
        for (const [dx, h] of [[0, 10], [10, 14], [20, 8]]) {
          box('#4d8a45', x + dx, HORIZON + 4 - h, 2, h)
          box(color, x + dx - 2, HORIZON - h, 6, 6)
        }
      } else for (const [dx, h] of [[0, 8], [8, 12], [14, 6]]) box('#8a6a48', x + dx, HORIZON + 4 - h, 2, h)
    }
  }

  /** Der Baum der Erkenntnis mit der Schlange. */
  function forbiddenTree(s: State) {
    const x = 300 - s.dist
    if (x < -120) return
    box('#6d4430', x + 38, 62, 18, 70)
    box('#6d4430', x + 30, 124, 34, 10)
    box('#3f7d3c', x, 26, 96, 44)
    box('#4f9148', x + 12, 14, 72, 48)
    box('#5fa653', x + 24, 8, 40, 30)
    for (const [dx, dy] of [[12, 40], [30, 24], [52, 34], [74, 46], [66, 20], [40, 52]]) {
      box('#d8433f', x + dx, dy, 8, 8)
      box('#ff9a8a', x + dx, dy, 2, 2)
    }
    sprite('snake', x + 26, 72 + (calm ? 0 : Math.round(Math.sin(s.frame * 0.05)) * 2))
  }

  /** Hecke und Tor. Erst wenn Adam und Eva hinausgehen, stehen dort die Wächter. */
  function gate(s: State) {
    const x = GATE + GATE_X - s.dist
    if (x > W + 40 || x < -160) return
    for (const dx of [-30, 70]) {
      box('#5c6b48', x + dx, 54, 30, 80)
      box('#6f7f56', x + dx, 50, 30, 10)
    }
    box('#5c6b48', x, 44, 70, 16)
    box('#6f7f56', x + 6, 40, 58, 6)
    if (s.dist <= GATE) return
    for (const dx of [-26, 74]) {
      g.globalAlpha = 0.3
      box('#fff3c4', x + dx - 12, 52, 46, 80)
      g.globalAlpha = 1
      box('#fff8e0', x + dx - 8, 74, 10, 34)
      box('#fff8e0', x + dx + 20, 74, 10, 34)
      box('#ffe9a0', x + dx + 2, 82, 18, 50)
      box('#fff8e0', x + dx + 4, 66, 14, 14)
    }
    const t = calm ? 0 : Math.floor(s.frame / 5)
    for (let i = 0; i < 8; i++) {
      const sway = Math.round(hash(i + t) * 3) * 2 - 2
      box('#e2562f', x + 28 + sway, 66 + i * 6, 14, 6)
      box('#ffe08a', x + 32 + sway, 66 + i * 6, 6, 6)
    }
    box('#e9b44c', x + 24, 114, 22, 4)
    box('#8d5a34', x + 32, 118, 6, 10)
  }

  function people(s: State) {
    if (s.mode === 'title' && s.taps < ACTION_TAPS) {
      // Vor den Blätterkleidern stehen beide hinter einem Busch.
      sprite('adam', s.x, 84)
      sprite('eve', s.x - 44, 86)
      box('#3f7d3c', s.x - 58, 106, 96, 34)
      box('#4f9148', s.x - 50, 100, 38, 12)
      box('#4f9148', s.x - 4, 100, 36, 12)
      for (let i = 0; i < s.taps; i++) {
        box('#b7dc86', s.x - 50 + i * 30, 106, 28, 28)
        sprite('leaf', s.x - 48 + i * 30, 108)
      }
      return
    }
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'B' : 'A'
    const clothes = s.dist > GATE ? 'Fur' : 'Leaf'
    const behind = follower(s, 42)
    if (behind.ducking) sprite(`eve${clothes}Duck${frame}`, s.x - 48, GROUND - 26)
    else sprite(`eve${clothes}${running ? frame : 'B'}`, s.x - 42, behind.y)
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    if (s.ducking) sprite(`adam${clothes}Duck${frame}`, s.x - 6, GROUND - 26)
    else sprite(`adam${clothes}${running ? frame : 'B'}`, s.x, s.y)
  }

  return {
    back(s) {
      const fade = clamp(s.dist / 14000)
      const hope = Math.round(clamp((s.dist - 20000) / (FIELD_END - 20000)) * 20) / 20
      bands(BLUE.map((color, i) => mix(mixRGB(color, DUST[i], fade), DAWN[i], hope * 0.7)))
      clouds(s.dist, 1 - fade * 0.7)
      // Gottes Zusage begleitet Adam und Eva als Stern.
      if (s.dist > 10500) {
        g.globalAlpha = 0.25
        box('#fff3c4', 480, 12, 40, 40)
        g.globalAlpha = 1
        sprite('star', 488, 20)
      }
      hills(s.dist, 1, [mix([126, 168, 140], [142, 124, 122], fade), mix([104, 156, 92], [134, 110, 88], fade)])
      const bare = clamp((s.dist - 3000) / 13000)
      ground(s.dist, mix([104, 158, 78], [150, 112, 78], bare), mix([150, 198, 104], [196, 156, 108], bare), -10, W + 10)
      plants(s)
      forbiddenTree(s)
      gate(s)
    },
    front: people,
  }
}
