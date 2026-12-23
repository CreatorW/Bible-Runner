import { BUILDING, FINISHED, LAMP, TORN } from '../chapters/solomon.ts'
import { ACTION_TAPS, PART_FRAMES, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const GREY: RGB[] = [[70, 84, 122], [112, 118, 146], [158, 150, 162], [204, 180, 160]]

export function solomonScene({ g, calm, view, box, bands, clouds, hills, ground, sprite, city }: Painter): Scene {
  /** Wie weit das Reich schon zerrissen ist. */
  const torn = (s: State) => s.dist > TORN ? 1 : s.mode === 'parting' ? clamp((s.modeFrame - 20) / (PART_FRAMES - 60)) : 0

  /** Der Tempel, `built` von 0 bis 1 wächst er von unten nach oben. */
  function temple(x: number, built: number, glory: number, frame: number) {
    const h = Math.round((built * 100) / 4) * 4
    const top = HORIZON - h
    g.save()
    g.beginPath()
    g.rect(x - 20, top, 240, h + 4)
    g.clip()
    box('#e6d6b4', x, HORIZON - 72, 200, 76)
    box('#cbb88f', x + 168, HORIZON - 72, 32, 76)
    box('#e6d6b4', x + 34, HORIZON - 98, 120, 100)
    box('#cbb88f', x + 134, HORIZON - 98, 20, 100)
    box('#e9b44c', x - 4, HORIZON - 76, 208, 6)
    box('#e9b44c', x + 28, HORIZON - 100, 132, 6)
    for (let i = 0; i < 9; i++) for (const dx of [0, 172]) if (i % 3 !== 1) box('#b5a27c', x + dx + 6, HORIZON - 64 + i * 7, 12, 2)
    // Die Säulen Jachin und Boas (1Kön 7,21)
    for (const dx of [44, 122]) {
      box('#c98d3c', x + dx, HORIZON - 74, 12, 76)
      box('#f0c860', x + dx, HORIZON - 74, 4, 76)
      box('#e9b44c', x + dx - 4, HORIZON - 80, 20, 8)
    }
    box('#8d5a34', x + 72, HORIZON - 60, 36, 64)
    box('#e9b44c', x + 88, HORIZON - 60, 4, 64)
    if (glory) box(`rgb(255 240 180 / ${glory})`, x + 72, HORIZON - 60, 36, 64)
    g.restore()
    if (built < 1) for (const dx of [-14, 206]) {
      box('#8d5a34', x + dx, HORIZON - 96, 4, 100)
      for (let y = 20; y < 96; y += 24) box('#a5703f', x + dx - 6, HORIZON - y, 16, 4)
    }
    if (glory) for (let i = 0; i < 22; i++) {
      const drift = calm ? 0 : Math.sin(frame * 0.02 + i) * 8
      g.globalAlpha = glory * 0.6
      box(i % 3 ? '#ffffff' : '#ffe9a0', x + hash(i) * 200 - 24 + drift, HORIZON - 20 - hash(i + 30) * 96, 48, 14)
      g.globalAlpha = 1
    }
  }

  /** Ein Riss läuft durch Hügel und Boden. */
  function crack(s: State) {
    const open = torn(s)
    const x = TORN + 260 - s.dist
    if (!open || x < -60 || x > W) return
    for (let y = 40, i = 0; y < 40 + open * (view.bottom - 40); y += 8, i++) {
      const w = (4 + (y / 20) * 2) * open
      box('#1f1830', x + (hash(i) - 0.5) * 22 - w / 2, y, w, 8)
    }
  }

  /** Wegweiser vor der Gabelung: Blau zeigt nach oben, Rot geradeaus. */
  function signpost(s: State) {
    const x = TORN + 660 - s.dist
    if (x < -60 || x > W) return
    box('#6d4430', x, 72, 6, 66)
    for (let i = 0; i < 5; i++) box('#3d6fa8', x + 6 + i * 6, 76 - i * 5, 8, 10)
    box('#3d6fa8', x + 28, 48, 14, 4)
    box('#3d6fa8', x + 38, 48, 4, 14)
    box('#c2453d', x + 6, 98, 30, 10)
    box('#c2453d', x + 36, 94, 4, 18)
    box('#c2453d', x + 40, 99, 6, 8)
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`bote${frame}`, s.x, s.y)
  }

  return {
    back(s) {
      const rip = torn(s)
      const hope = clamp((s.dist - 23500) / 2500)
      const sad = Math.max(rip, clamp((s.dist - 15300) / 1700) * 0.6) * (1 - hope)
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], hope * 0.7), GREY[i], sad)))
      clouds(s.dist, 0.9 - sad * 0.4)
      const land = (color: RGB) => mix(color, [120, 112, 120], sad * 0.6)
      hills(s.dist, 1, [land([168, 172, 138]), land([150, 158, 104])])
      if (s.dist < TORN) city(s.dist * 0.4 + 2000, 0, sad * 0.4)
      if (s.mode === 'title') temple(330, s.taps / ACTION_TAPS * 0.6, 0, 0)
      else if (s.dist > BUILDING - 2500 && s.dist < TORN + 10) {
        temple(640 - (s.dist - BUILDING) * 0.065, clamp((s.dist - 6000) / (FINISHED - 6300)), clamp((s.dist - FINISHED) / 500) * (1 - clamp((s.dist - 15300) / 700)), s.frame)
      }
      ground(s.dist, land([178, 154, 100]), land([222, 200, 136]), -10, W + 10)
      crack(s)
      signpost(s)
      if (s.dist > LAMP - 900) temple(LAMP + 80 - s.dist, 1, 0, 0)
    },
    platform(s, { x, w, y }) {
      if (y > 40) {
        box('#8f98ac', x, y, w, HORIZON + 6 - y)
        for (let dx = 10; dx < w - 20; dx += 34) box('#7a8298', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
        box('#c6cede', x, y, w, 6)
        return
      }
      // Die hohe Straße steht auf Pfeilern, darunter läuft der andere Weg weiter.
      for (let dx = 20; dx < w; dx += 160) {
        box('#707890', x + dx, y + 12, 14, HORIZON - y - 10)
        box('#8f98ac', x + dx, y + 12, 5, HORIZON - y - 10)
        box('#3d6fa8', x + dx + 60, y - 30, 22, 14)
        box('#6d4430', x + dx + 56, y - 30, 4, 30)
        box('#c2453d', x + dx + 104, HORIZON - 42, 22, 14)
        box('#6d4430', x + dx + 100, HORIZON - 42, 4, 44)
      }
      box('#8f98ac', x, y + 4, w, 10)
      box('#c6cede', x, y, w, 6)
    },
    front: people,
  }
}
