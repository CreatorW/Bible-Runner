import { ARK, LAND_END, RAIN } from '../chapters/noah.ts'
import { ACTION_TAPS, GROUND, HERO_X, PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const STORM: RGB[] = [[44, 52, 78], [62, 72, 98], [84, 96, 118], [112, 122, 136]]
/** Bildschirm-x der Arche, wenn die Welt vor ihr anhält. */
const ARK_X = 290
const ARK_Y = 56

export function noahScene({ g, calm, view, box, bands, clouds, hills, tree, ground, sprite, ark, rainbow }: Painter): Scene {
  /** 0 Sonne, 1 Unwetter. */
  const storm = (s: State) => s.seaOpen ? 0.6 - 0.6 * clamp((s.dist - ARK) / 1500) : clamp((s.dist - RAIN - 300) / 2000)
  /** Wie hoch die Flut die Arche hebt, 0 bis 1. */
  const flood = (s: State) => s.mode === 'parting' ? clamp((s.modeFrame - 15) / 50) * clamp((PART_FRAMES - 10 - s.modeFrame) / 45) : 0
  const sway = (s: State, speed: number) => calm ? 0 : Math.round(Math.sin(s.frame * speed) * 1.5) * 2

  function plants(s: State) {
    for (let i = Math.floor((s.dist - 60) / 82); i * 82 < s.dist + W; i++) {
      const at = i * 82 + hash(i) * 30
      const x = at - s.dist
      // Platz für die Arche, am Anfang und am Ende des Regens
      if (at < 500 || (at > ARK + ARK_X - 60 && at < ARK + ARK_X + 230)) continue
      if (at < ARK + ARK_X) {
        if (hash(i + 50) > 0.4) tree(x, 1, i)
        continue
      }
      // Im neuen Land liegt erst Schlamm, dann wächst alles nach.
      const grow = clamp((at - ARK - 1500) / 6000)
      if (hash(i + 50) > 0.6 && grow > 0.3) tree(x, grow, i)
      else {
        box('#7fb0c8', x, HORIZON + 4, 34 * (1 - grow), 4)
        for (const [dx, h] of [[0, 6], [8, 10], [16, 8]]) box('#5f9a4c', x + dx, HORIZON + 4 - h * (0.4 + grow), 2, h * (0.4 + grow))
        if (grow > 0.5) box(['#f2708a', '#ffd257', '#ffffff'][i % 3], x + 6, HORIZON - 12 * grow, 6, 6)
      }
    }
  }

  /** Die Baustelle: Drei Bretter fehlen noch, bei jedem Tippen sitzt eines. */
  function site(s: State) {
    const x = 270 - s.dist
    if (x < -240) return
    ark(x, ARK_Y)
    const next = s.mode === 'title' && s.chapter.intro[s.line].action && (calm || s.frame % 40 < 24)
    for (let i = 0; i < ACTION_TAPS; i++) {
      const color = i < s.taps ? '#b0713f' : next && i === s.taps ? '#ffe08a' : '#2d1c33'
      box(color, x + 30 + i * 52, ARK_Y + 44, 40, 10)
      if (i < s.taps) for (const dx of [2, 34]) box('#e9efe8', x + 32 + i * 52 + dx, ARK_Y + 48, 2, 2)
    }
    // Leiter und Holzstapel
    for (const dx of [216, 228]) box('#8d5a34', x + dx, ARK_Y + 20, 4, 60)
    for (let i = 0; i < 5; i++) box('#8d5a34', x + 216, ARK_Y + 26 + i * 11, 16, 2)
  }

  function finishedArk(s: State) {
    const x = ARK + ARK_X - s.dist
    if (x > W + 20 || x < -240) return
    const up = flood(s)
    const y = ARK_Y - up * 34 + (up ? sway(s, 0.06) : 0)
    ark(x, y)
    const shut = s.mode === 'parting' && s.modeFrame > 12
    box(shut ? '#b0713f' : '#2d1c33', x + 26, y + 42, 26, 28)
    if (shut) return
    // Rampe zur offenen Tür
    for (let i = 0; i < 8; i++) box('#a5703f', x - 22 + i * 7, y + 80 - i * 2, 8, 4)
  }

  /** Wer gefunden wurde, läuft zu zweit voraus zur Arche. */
  function pairs(s: State) {
    s.chapter.finds.forEach(({ sprite: name, at }, i) => {
      if (!s.found[i] || (name !== 'lion' && name !== 'lamb')) return
      const x = HERO_X + 50 + (s.dist - at) * 0.22
      if (x > W) return
      for (const dx of [0, 32]) {
        const hop = calm ? 0 : Math.max(0, Math.sin(s.frame * 0.25 + dx)) * 4
        sprite(name, x + dx, HORIZON - 20 - hop)
      }
    })
  }

  function rain(s: State) {
    const strength = storm(s)
    if (s.seaOpen || strength < 0.2) return
    g.globalAlpha = strength * 0.6
    const height = GROUND - view.top
    for (let i = 0; i < 70 * strength; i++) {
      const fall = hash(i) * height + (calm ? 0 : s.frame * (7 + hash(i + 9) * 3))
      box('#c4dcea', (hash(i + 40) * W + W - (fall * 0.2) % W) % W, view.top + (fall % height), 2, 10)
    }
    g.globalAlpha = 1
  }

  /** Die Welle hinter Noah. Ohne Vorsprung bleibt sie vor den Füßen seiner Frau stehen. */
  function wave(s: State) {
    if (!s.chased) return
    const edge = 108 - s.lead * 0.9 + (s.mode === 'caught' ? Math.min(6, s.modeFrame) : 0)
    for (let x = -4; x < edge; x += 8) {
      const top = GROUND + 4 - Math.min(76, (edge - x) * 0.9) + (calm ? 0 : Math.round(Math.sin(x * 0.09 - s.frame * 0.12) * 2) * 2)
      box('#2f6f9e', x, top, 8, GROUND + 10 - top)
      box('#4b93bd', x, top + 4, 8, 6)
      box('#e2f2f4', x, top, 8, 4)
    }
  }

  function floodFront(s: State) {
    const up = flood(s)
    if (!up) return
    for (let i = 0; i <= W / 16; i++) {
      const y = GROUND + 6 - up * 50 + (calm ? 0 : Math.round(Math.sin(i * 0.8 + s.frame * 0.06) * 2) * 2)
      box('#2f6f9e', i * 16, y, 16, view.bottom - y)
      box('#4b93bd', i * 16, y + 8, 16, 8)
      box('#d9f1f2', i * 16, y, 16, 2)
    }
  }

  function people(s: State) {
    // Während der Flut sind alle in der Arche.
    if (s.mode === 'parting') return
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    sprite(`noahWife${frame}`, s.x - 42, follower(s, 42))
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`noah${frame}`, s.x, s.y)
  }

  return {
    pit: '#2f6f9e',
    back(s) {
      const dark = storm(s)
      bands(BLUE.map((color, i) => mix(color, STORM[i], dark)))
      const bow = clamp((s.dist - 23300) / (LAND_END - 23300))
      if (bow) {
        g.globalAlpha = bow * 0.9
        rainbow(400, 190, 170)
        g.globalAlpha = 1
      }
      clouds(s.dist, 1 - dark * 0.65)
      const mud = s.seaOpen ? 1 - clamp((s.dist - ARK - 1500) / 6000) : 0
      const land = (color: RGB, wet: RGB) => mix(mixRGB(color, [128, 104, 84], mud), wet, dark * 0.6)
      hills(s.dist, 1, [land([126, 168, 140], [58, 72, 92]), land([104, 156, 92], [48, 72, 72])])
      ground(s.dist, land([112, 156, 80], [58, 78, 70]), land([164, 200, 108], [96, 122, 106]), -10, W + 10)
      plants(s)
      site(s)
      finishedArk(s)
      pairs(s)
    },
    front(s) {
      people(s)
      wave(s)
      floodFront(s)
      rain(s)
    },
  }
}
