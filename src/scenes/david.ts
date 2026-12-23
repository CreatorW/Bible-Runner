import { ARK_HOME, GIANT, KINGDOM, VALLEY } from '../chapters/david.ts'
import { ACTION_TAPS, GROUND, HERO_X, SLING_TARGET, W, aimY, follower, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'

/** So viele Bilder fliegt der Stein. */
const FLIGHT = 18

export function davidScene({ g, calm, view, box, bands, clouds, hills, tree, ground, sprite, carryArk }: Painter): Scene {
  const war = (s: State) => clamp((s.dist - VALLEY + 800) / 2000) * (1 - clamp((s.dist - GIANT - 300) / 1200))
  const royal = (s: State) => clamp((s.dist - 22500) / 3000)

  /** Samuel salbt David, dahinter stehen die großen Brüder. */
  function anointing(s: State) {
    if (s.mode !== 'title') return
    for (const [i, who] of (['man', 'builder', 'esau', 'man'] as const).entries()) sprite(`${who}B`, 330 + i * 52, 80)
    sprite('noahB', s.x - 46, 92)
    sprite('horn', s.x - 10, 72)
    for (let i = 0; i < s.taps * 3; i++) {
      const fall = calm ? i * 3 : (i * 7 + s.frame * 0.5) % 22
      box('#ffd873', s.x + 10 + (i % 3) * 5, s.y - 8 + fall, 3, 5)
    }
    if (s.taps === ACTION_TAPS) box('#ffe9a0', s.x + 6, s.y - 4, 24, 3)
  }

  function sheep(s: State) {
    for (let i = 0; i < 24; i++) {
      const at = 800 + i * 300 + hash(i) * 120
      const x = at - s.dist
      if (at < VALLEY - 500 && x > -30 && x < W) sprite('lamb', x, HORIZON - 18 + (calm || hash(i + Math.floor(s.frame / 50)) > 0.3 ? 0 : 2))
    }
  }

  /** Die Lager beider Heere: erst Israel in Weiß, nach Goliat die Philister in Rot. */
  function camps(s: State) {
    const scroll = s.dist * 0.5
    for (let i = Math.floor((scroll - 80) / 110); i * 110 < scroll + W; i++) {
      const at = i * 110 + hash(i) * 30
      if (at < VALLEY * 0.5 + 200 || at > GIANT * 0.5 + 900) continue
      const x = at - scroll
      const enemy = at > GIANT * 0.5 + 250
      for (let y = 0; y < 32; y += 4) box(enemy ? (y & 4 ? '#a83c40' : '#b84a48') : (y & 4 ? '#ddd3c0' : '#efe9dc'), x + 30 - y, HORIZON - 34 + y, 8 + y * 2, 4)
      box('#3f2c3c', x + 28, HORIZON - 14, 12, 16)
      box('#6d4430', x + 74, HORIZON - 60, 4, 62)
      box(enemy ? '#8c2f35' : '#3d6fa8', x + 78, HORIZON - 60, 22, 14)
    }
  }

  function goliath(s: State) {
    const x = GIANT + 280 - s.dist + HERO_X - 150
    if (x < -160 || x > W + 20) return
    const after = s.dist > GIANT || (s.mode === 'run' && s.dist === GIANT)
    const fall = after ? 1 : s.hit ? clamp((s.thrown - FLIGHT - 6) / 30) ** 2 : 0
    g.save()
    // Er fällt auf sein Gesicht, also nach vorn (1Sam 17,49).
    g.translate(Math.round(x), GROUND + 2)
    g.rotate((-Math.PI / 2) * fall)
    box('#8d5a34', -8, -118, 4, 118)
    box('#d9cfbe', -10, -132, 8, 16)
    sprite('goliath', 0, -96)
    g.restore()
  }

  /** Schleuder, Zielring und Stein. */
  function sling(s: State) {
    if (s.mode !== 'sling') return
    const hand = { x: s.x + 20, y: s.y - 4 }
    const aim = { x: GIANT + 280 - s.dist + 20, y: aimY(s) }
    for (let i = 0; i < Math.max(1, 5 - s.misses) - (s.thrown ? 1 : 0); i++) box('#d9cfbe', s.x + 50 + i * 12, GROUND - 6, 8, 6)
    if (!s.thrown) {
      const turn = s.modeFrame * (calm ? 0.12 : 0.3)
      const stone = { x: hand.x + Math.cos(turn) * 24, y: hand.y + Math.sin(turn) * 9 - 6 }
      for (let i = 1; i < 6; i++) box('#8d5a34', hand.x + ((stone.x - hand.x) * i) / 6, hand.y + ((stone.y - hand.y) * i) / 6, 2, 2)
      box('#efe9dc', stone.x - 3, stone.y - 3, 8, 8)
    } else if (s.thrown < FLIGHT || !s.hit) {
      const t = s.thrown / FLIGHT
      box('#efe9dc', hand.x + (aim.x - hand.x) * t, hand.y + (aim.y - hand.y) * t, 8, 8)
    }
    if (s.hit) {
      if (s.thrown >= FLIGHT && s.thrown < FLIGHT + 8) for (const [dx, dy] of [[-10, 0], [10, 0], [0, -10], [0, 10], [0, 0]]) box('#ffe08a', aim.x + dx - 3, aim.y + dy - 3, 8, 8)
      return
    }
    // Die Stirn leuchtet, der Ring wandert darüber hinweg.
    const close = Math.abs(aim.y - SLING_TARGET) < 12
    g.globalAlpha = 0.5
    box('#ffe08a', aim.x - 8, SLING_TARGET - 4, 20, 8)
    g.globalAlpha = 1
    const color = close ? '#ffe08a' : '#ffffff'
    for (const [dx, dy, w, h] of [[-14, -14, 32, 4], [-14, 10, 32, 4], [-14, -10, 4, 20], [14, -10, 4, 20]]) {
      box('#181436', aim.x + dx - 2, aim.y + dy - 2, w + 4, h + 4)
      box(color, aim.x + dx, aim.y + dy, w, h)
    }
  }

  function jerusalem(s: State) {
    const scroll = s.dist * 0.4
    const start = (GIANT + 900) * 0.4 + 420
    for (const row of [1, 0]) for (let i = Math.floor((scroll - 100) / 76); i * 76 < scroll + W; i++) {
      const at = i * 76 + row * 38
      if (at < start) continue
      const x = at - scroll
      const h = 26 + row * 34 + Math.floor(hash(i + row * 30) * 4) * 6
      const top = HORIZON - 18 - h
      const wall = (color: RGB) => mix(color, [226, 150, 110], royal(s) * 0.4)
      box(wall(row ? [206, 180, 146] : [226, 198, 158]), x, top, 70, h + 20)
      box(wall([184, 154, 122]), x + 56, top, 14, h + 20)
      box(wall([244, 222, 182]), x - 2, top - 4, 74, 6)
      box(wall([104, 74, 72]), x + 14, top + 12, 10, 12)
      if (row) continue
      // Stadtmauer davor
      box(wall([214, 178, 128]), x, HORIZON - 26, 76, 28)
      for (let dx = 0; dx < 76; dx += 19) box(wall([232, 200, 150]), x + dx, HORIZON - 34, 11, 10)
      for (let dx = 8; dx < 76; dx += 24) box(wall([186, 148, 104]), x + dx, HORIZON - 14 + (dx % 5) * 2, 14, 2)
    }
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.dist > ARK_HOME) carryArk(s.x - 74, follower(s, 118), follower(s, 50), frame)
    else if (s.mode !== 'title' && s.dist < VALLEY) sprite('lamb', s.x - 34, follower(s, 34) + 24)
    if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`${s.dist > GIANT + 900 ? 'davidKing' : 'david'}${frame}`, s.x, s.y)
    sling(s)
  }

  return {
    pit: '#2f7fa8',
    back(s) {
      const gold = royal(s)
      bands(BLUE.map((color, i) => mix(color, DAWN[i], gold * 0.8 + war(s) * 0.25)))
      clouds(s.dist, 0.9)
      const land = (peace: RGB) => mix(peace, [172, 140, 96], Math.max(war(s) * 0.55, clamp((s.dist - GIANT) / 2000) * 0.6))
      hills(s.dist, 1, [land([142, 176, 128]), land([112, 160, 90])])
      jerusalem(s)
      camps(s)
      ground(s.dist, land([124, 158, 78]), land([172, 200, 110]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 230); i * 230 < s.dist + W; i++) {
        const at = i * 230 + hash(i) * 90
        if (at > 620 && at < VALLEY + 300) tree(at - s.dist, 1, i)
      }
      sheep(s)
      anointing(s)
      goliath(s)
    },
    platform(s, { x, w, y }) {
      const inPit = s.pits.some(p => x > p.x && x < p.x + p.w)
      const [body, line, top] = s.dist > KINGDOM ? ['#c9a478', '#ae8a62', '#ecd0a0'] : ['#8d8478', '#756c64', '#b8aea0']
      box(body, x + 4, y + 6, w - 8, (inPit ? view.bottom : HORIZON + 6) - y - 6)
      for (let dx = 12; dx < w - 20; dx += 34) box(line, x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box(top, x, y, w, 8)
    },
    front: people,
  }
}
