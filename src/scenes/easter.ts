import { GARDEN, GRAVE, HOMEWARD, HOUSE, MARY, MEETING } from '../chapters/easter.ts'
import { ACTION_TAPS, HERO_X, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'
import { upperRoom } from './room.ts'
import { tomb } from './tomb.ts'

const FRIENDS = ['esauB', 'manB', 'josefB', 'andreasB', 'builderB'] as const

export function easterScene(painter: Painter): Scene {
  const { g, calm, box, bands, stars, moon, clouds, hills, city, tree, ground, sprite } = painter
  const room = upperRoom(painter)
  const grave = tomb(painter)
  /** Erst Nacht, dann Morgenrot, dann Tag und am Ende Abend. */
  const dawn = (s: State) => clamp(s.dist / 9000)
  const day = (s: State) => clamp((s.dist - 12500) / 4000)
  const late = (s: State) => clamp((s.dist - 21500) / 2600)
  const dark = (s: State) => Math.max(1 - dawn(s), late(s))

  function shine(x: number, y: number, size: number, strength: number) {
    g.globalAlpha = strength * 0.13
    for (const r of [size, size * 0.72, size * 0.45]) {
      box('#fff0b8', x - r, y - r * 0.6, r * 2, r * 1.2)
      box('#fff0b8', x - r * 0.6, y - r, r * 1.2, r * 2)
    }
    g.globalAlpha = 1
  }

  function sunrise(s: State) {
    const up = clamp((s.dist - 9500) / 7500)
    if (!up || s.dist > HOMEWARD + 500) return
    const y = HORIZON + 10 - up * 104
    shine(450, y, 90, up)
    for (let dy = -18; dy < 18; dy += 4) {
      const half = Math.round(Math.sqrt(18 * 18 - (dy + 2) ** 2) / 2) * 2
      box('#ffe08a', 450 - half, y + dy, half * 2, 4)
    }
  }

  function door(s: State) {
    const x = 262 - s.dist
    if (x < -90) return
    box('#4a3d5c', x - 200, HORIZON - 104, 280, 106)
    box('#5c4c70', x - 204, HORIZON - 110, 288, 8)
    box('#1c1430', x, HORIZON - 58, 40, 60)
    // Mit jedem Tippen geht die Tür weiter auf.
    const open = s.taps / ACTION_TAPS
    if (open) box('#8a7fb0', x + 40 - open * 40, HORIZON - 58, open * 40, 60)
    box('#8d5a34', x, HORIZON - 58, 40 - open * 32, 60)
    box('#6d4430', x + 30 - open * 26, HORIZON - 32, 4, 6)
    if (s.mode === 'title') sprite('noomiB', x - 176, HORIZON - 42)
  }

  function garden(s: State) {
    for (let i = Math.floor((s.dist - 60) / 170); i * 170 < s.dist + W; i++) {
      const at = i * 170 + hash(i) * 90
      if (at < GARDEN + 250 || at > HOMEWARD + 300 || (at > GRAVE + 250 && at < MARY + 520)) continue
      if (i % 2) tree(at - s.dist, 0.9, i)
      for (let k = 0; k < 4; k++) {
        const x = at + 40 + k * 22 - s.dist
        const h = 6 + Math.floor(hash(i + k) * 3) * 2
        box('#5f8a3e', x + 2, HORIZON - h, 2, h + 2)
        box(['#f2a24a', '#e8657a', '#fff3c4', '#b79be0'][(i + k) % 4], x, HORIZON - h - 4, 6, 5)
      }
    }
  }

  function mary(s: State) {
    const x = MARY + 330 - s.dist
    if (x < -80 || x > W + 80) return
    shine(x + 60, HORIZON - 30, 70, 1)
    sprite('noomiB', x, HORIZON - 42)
    g.save()
    g.translate(Math.round(x) + 78, 0)
    g.scale(-1, 1)
    sprite('jesusB', 0, HORIZON - 46)
    g.restore()
  }

  /** Zehn Jünger sind da: Judas und Thomas fehlen (Joh 20,24), Johannes kommt dazu. */
  function meeting(s: State) {
    const x = 60 + (MEETING - s.dist) * 0.5
    if (x > W || s.dist < HOUSE) return
    const seen = clamp((s.dist - 25000) / 250)
    shine(x + 178, HORIZON - 34, 100, seen)
    for (let i = 0; i < 9; i++) {
      const hop = calm || s.mode !== 'end' ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.12 + i * 1.7) * 3)) * 2
      const px = x + i * 34 + (i > 4 ? 60 : 0)
      const who = i === 4 ? 'masonB' : FRIENDS[i % 5]
      if (i < 5) sprite(who, px, HORIZON - 42 - hop)
      else {
        g.save()
        g.translate(Math.round(px) + 34, 0)
        g.scale(-1, 1)
        sprite(who, 0, HORIZON - 42 - hop)
        g.restore()
      }
    }
    g.globalAlpha = seen
    sprite('jesusB', x + 174, HORIZON - 48)
    g.globalAlpha = 1
  }

  return {
    pit: '#1a1430',
    back(s) {
      const evening = late(s)
      const sky = BLUE.map((color, i) => mixRGB(mixRGB(NIGHT[i], DAWN[i], dawn(s)), color, day(s)))
      bands(sky.map((color, i) => evening < 0.5 ? mix(color, DAWN[i], evening * 2) : mix(DAWN[i], NIGHT[i], evening * 2 - 1)))
      if (dark(s) > 0.6) {
        stars(s.frame)
        moon(-6)
      }
      sunrise(s)
      clouds(s.dist, 0.8 - dark(s) * 0.6)
      const land = (color: RGB) => mix(color, [40, 36, 72], dark(s) * 0.75)
      hills(s.dist, 1, [land([160, 184, 150]), land([116, 160, 104])])
      const dusk = clamp(dark(s) * 1.4)
      const start = HOMEWARD * 0.5 + 330
      if (s.dist < GARDEN + 500) city(s.dist * 0.5, 0, dusk, GARDEN * 0.5)
      if (s.dist > HOMEWARD) city(s.dist * 0.5, start, dusk)
      if (s.dist < GARDEN + 500 || s.dist > HOMEWARD) {
        // Nur so weit dunkeln, wie auch der Himmel dunkel ist.
        g.globalAlpha = dark(s) * 0.55
        box('#1c1546', 0, HORIZON - 100, W, 102)
        g.globalAlpha = 1
      }
      const green = clamp((s.dist - GARDEN + 100) / 500) * (1 - clamp((s.dist - HOMEWARD) / 600))
      ground(s.dist, land(mixRGB([206, 188, 158], [124, 166, 88], green)), land(mixRGB([236, 222, 194], [166, 206, 116], green)), -10, W + 10)
      door(s)
      garden(s)
      const at = GRAVE + 330 - s.dist
      if (at < W + 40 && at > -340) {
        shine(at + 106, HORIZON - 28, 60, 1)
        grave(at, 62, false)
        box('#ffe9b0', at + 96, HORIZON - 44, 20, 46)
        sprite('linen', at + 94, HORIZON - 20)
      }
      mary(s)
      room(s, HOUSE)
      meeting(s)
    },
    platform(_, { x, w, y }) {
      box('#7a6480', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#66526e', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#b7a0b0', x, y, w, 5)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const pose = running && Math.floor(s.frame / (s.speed < 5 ? 9 : 5)) % 2 ? 'A' : 'B'
      // Petrus läuft auf der hinteren Bahn und muss darum nicht springen. Im Grab bleibt er zurück.
      const x = HERO_X + s.rival - Math.max(0, s.dist - GRAVE)
      if (x > -50 && x < W) sprite(`mason${s.mode === 'run' ? (Math.floor(s.frame / 6) % 2 ? 'A' : 'B') : 'B'}`, x, 82)
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`john${pose}`, s.x, s.y)
    },
  }
}
