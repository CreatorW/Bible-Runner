import { CAMP, PROMISE } from '../chapters/abraham.ts'
import { ACTION_TAPS, H, PART_FRAMES, W, follower, type State } from '../game.ts'
import { DAWN, HORIZON, NIGHT, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'

const CELL = 12

export function abrahamScene({ g, calm, view, box, bands, stars, hills, ground, sprite }: Painter): Scene {
  /** 0 Abend oder Morgen, 1 tiefe Nacht. */
  const night = (s: State) => s.seaOpen ? 1 - clamp((s.dist - PROMISE - 1500) / 6000) : clamp((s.dist + 150) / 900)

  /** Eingesammelte Sterne leuchten am Himmel. Bei der Verheißung kommen alle anderen dazu. */
  function promised(s: State, dark: number) {
    const got = s.sparks.filter(k => k.got).length
    const all = s.seaOpen ? 1 : s.mode === 'parting' ? clamp((s.modeFrame - 20) / (PART_FRAMES - 70)) : 0
    g.globalAlpha = dark
    for (let i = 0; i < got + all * 90; i++) {
      const x = 10 + hash(i + 300) * (W - 20)
      const y = view.top + 8 + hash(i + 500) * (80 - view.top)
      const big = calm || hash(i + Math.floor(s.frame / 30)) > 0.15
      box('#ffe08a', x - 2, y, big ? 6 : 2, 2)
      box('#ffe08a', x, y - 2, 2, big ? 6 : 2)
      box('#fff8e0', x, y, 2, 2)
    }
    g.globalAlpha = 1
  }

  function tent(x: number, y: number, size: number, lamp: boolean) {
    for (let i = 0; i < size; i += 4) {
      box('#6b4a3c', x - i, y - size + i, i * 2 + 6, 4)
      box('#80594a', x - i, y - size + i, i, 4)
    }
    for (let i = 0; i < size * 0.6; i += 4) box(lamp ? '#ffcf6b' : '#2d1c33', x - i * 0.4, y - size * 0.6 + i, i * 0.8 + 4, 4)
  }

  function camp(s: State) {
    for (let i = Math.floor((s.dist - 100) / 340); i * 340 < s.dist + W + 60; i++) {
      const at = i * 340 + hash(i) * 120
      if (at > CAMP + 300) tent(at - s.dist, HORIZON + 4, 36 + Math.floor(hash(i + 3) * 4) * 4, true)
    }
    // Das Zelt am Anfang: Dach, Stangen und Stoff verschwinden Tipp für Tipp.
    const x = 380 - s.dist
    if (x < -80) return
    if (s.taps === 0) tent(x, 134, 72, false)
    else if (s.taps === 1) tent(x, 134, 44, false)
    else sprite('bundle', x - 12, 112)
    if (s.taps < ACTION_TAPS) for (const dx of [-72, 4, 76]) box('#8d5a34', x + dx, 90, 4, 44)
  }

  /** Alles außerhalb des Lichts liegt im Dunkeln. Mehr Sterne, mehr Sicht. */
  function darkness(s: State, dark: number) {
    if (s.mode === 'title' || s.mode === 'parting' || dark < 0.05) return
    const reach = 265 + s.sparks.filter(k => k.got).length * 5
    const cell = (x: number, y: number, h: number) => {
      const away = Math.hypot(x + CELL / 2 - s.x - 60, (y - 116) * 1.6) / reach
      const alpha = Math.round(clamp((away - 0.62) * 2.2) * 5) / 5 * clamp((y - 66) / 36) * dark * 0.88
      if (alpha <= 0) return
      g.globalAlpha = alpha
      box('#0c0a20', x, y, CELL, h)
    }
    for (let x = 0; x < W; x += CELL) {
      for (let y = 66; y < H; y += CELL) cell(x, y, CELL)
      cell(x, H, view.bottom - H)
    }
    g.globalAlpha = 1
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.dist > 21900) sprite(`child${frame}`, s.x - 68, follower(s, 68) + 16)
    sprite(`sara${frame}`, s.x - 42, follower(s, 42))
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`abraham${frame}`, s.x, s.y)
  }

  return {
    back(s) {
      const dark = night(s)
      bands(DAWN.map((color, i) => mix(color, NIGHT[i], dark)))
      if (dark > 0.3) {
        g.globalAlpha = dark
        stars(s.frame)
      }
      promised(s, dark)
      if (s.seaOpen && dark < 0.7) {
        const y = 112 - (1 - dark) * 84
        box('#fff0b8', 420, y, 40, 40)
        box('#fff0b8', 414, y + 8, 52, 24)
      }
      const land = (color: RGB) => mix(color, [58, 46, 84], dark * 0.75)
      hills(s.dist, 0.8, [land([190, 128, 110]), land([206, 150, 104])])
      ground(s.dist, land([216, 166, 108]), land([244, 206, 146]), -10, W + 10)
      camp(s)
      // Die Herde zieht mit.
      if (s.mode !== 'title') for (let i = 0; i < 3; i++) sprite('lamb', s.x - 146 + i * 30, HORIZON - 20 - (calm ? 0 : Math.max(0, Math.sin(s.frame * 0.2 + i * 2)) * 4))
    },
    front(s) {
      darkness(s, night(s))
      people(s)
    },
  }
}
