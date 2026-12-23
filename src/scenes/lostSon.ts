import { HOME, HUNGRY, PARTY, TURN } from '../chapters/lostSon.ts'
import { W, follower, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const GREY: RGB[] = [[134, 136, 148], [166, 164, 164], [190, 184, 172], [208, 200, 180]]

export function lostSonScene({ g, calm, view, box, bands, clouds, hills, tree, ground, sprite }: Painter): Scene {
  /** In der Fremde wird alles grau, auf dem Heimweg kommen die Farben zurück. */
  const famine = (s: State) => clamp((s.dist - 6500) / 2500) * (1 - clamp((s.dist - TURN) / 3000))
  const evening = (s: State) => clamp((s.dist - 21500) / 4000)

  /** Das Haus des Vaters: am Anfang und am Ende dasselbe. */
  function house(s: State, x: number) {
    if (x < -220 || x > W + 20) return
    const party = s.dist > HOME
    box('#d9b98a', x, HORIZON - 66, 170, 68)
    box('#c09c70', x + 140, HORIZON - 66, 30, 68)
    box('#f0d8ac', x - 4, HORIZON - 72, 178, 8)
    box('#6d4430', x + 62, HORIZON - 42, 28, 44)
    for (const dx of [20, 108]) box(party ? '#ffd873' : '#6d4430', x + dx, HORIZON - 50, 20, 18)
    if (!party) return
    for (let i = 0; i < 9; i++) box(['#d8433f', '#e9b44c', '#6db8d0'][i % 3], x + 4 + i * 19, HORIZON - 62 + Math.round(Math.sin((i / 8) * Math.PI) * 4) * 2, 10, 10)
  }

  function packing(s: State) {
    if (s.mode !== 'title') return
    sprite('fatherB', 240, 92)
    sprite('brotherB', 290, 92)
    if (!s.taps) return
    const size = 12 + s.taps * 8
    box('#8f77b8', 360 - size / 2, 138 - size, size, size)
    box('#66518f', 360 + size / 4, 138 - size, size / 4, size)
    box('#e9b44c', 360 - size / 2, 138 - size * 0.6, size, 4)
  }

  /** Die fremde Stadt, in der er alles ausgibt. */
  function town(s: State) {
    const scroll = s.dist * 0.5
    for (let i = Math.floor((scroll - 100) / 88); i * 88 < scroll + W; i++) {
      const at = i * 88 + hash(i) * 14
      if (at < 1750 || at > HUNGRY * 0.5 - 100) continue
      const h = 44 + Math.floor(hash(i + 3) * 5) * 10
      const x = at - scroll
      const wall: RGB = [[222, 142, 112], [214, 178, 110], [176, 140, 176]][Math.abs(i) % 3] as RGB
      box(mix(wall, [140, 134, 134], famine(s) * 0.7), x, HORIZON - h, 78, h + 2)
      box(mix([240, 214, 170], [160, 154, 150], famine(s) * 0.7), x - 2, HORIZON - h - 5, 82, 6)
      box('#4a3040', x + 12, HORIZON - 26, 16, 28)
      box('#ffd873', x + 46, HORIZON - h + 14, 14, 14)
    }
  }

  function pigs(s: State) {
    for (let i = Math.floor((s.dist - 60) / 110); i * 110 < s.dist + W; i++) {
      const at = i * 110 + hash(i) * 60
      if (at < HUNGRY + 300 || at > TURN - 200) continue
      const x = at - s.dist
      box('#6d5644', x - 6, HORIZON, 40, 4)
      sprite('pig', x, HORIZON - 17 + (calm || hash(i + Math.floor(s.frame / 40)) > 0.4 ? 0 : 2))
    }
    // Zaun
    const [x0, x1] = [Math.max(-10, HUNGRY + 260 - s.dist), Math.min(W + 10, TURN - 150 - s.dist)]
    if (x0 >= x1) return
    for (const y of [22, 12]) box('#7d5a42', x0, HORIZON - y, x1 - x0, 3)
    for (let i = Math.ceil((s.dist + x0) / 46); i * 46 < s.dist + x1; i++) box('#8d6a50', i * 46 - s.dist, HORIZON - 28, 5, 30)
  }

  function feast(s: State) {
    for (let i = Math.floor((s.dist - 60) / 150); i * 150 < s.dist + W; i++) {
      const at = i * 150 + hash(i) * 60
      if (at < 21500 || at > PARTY + 330) continue
      const hop = calm ? 0 : Math.abs(Math.sin(s.frame * 0.13 + i)) * 8
      g.globalAlpha = 0.8
      sprite((['womanB', 'manB', 'rahelB', 'boasB'] as const)[Math.abs(i) % 4], at - s.dist, HORIZON - 42 - hop)
      g.globalAlpha = 1
    }
  }

  return {
    pit: '#33262c',
    back(s) {
      const [poor, late] = [famine(s), evening(s)]
      bands(BLUE.map((color, i) => mix(mixRGB(color, GREY[i], poor), DAWN[i], late * 0.8)))
      clouds(s.dist, 0.9 - poor * 0.4)
      const land = (color: RGB) => mix(mixRGB(color, [150, 136, 118], poor * 0.8), [196, 140, 110], late * 0.25)
      hills(s.dist, 1, [land([150, 184, 126]), land([118, 164, 88])])
      town(s)
      ground(s.dist, land([132, 164, 78]), land([184, 206, 112]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 240); i * 240 < s.dist + W; i++) {
        const at = i * 240 + hash(i) * 90
        if (at > 660 && at < 25300) tree(at - s.dist, 1, i, 1 - poor)
      }
      house(s, 370 - s.dist)
      house(s, HOME + 700 - s.dist)
      house(s, PARTY + 230 - s.dist)
      pigs(s)
      feast(s)
      packing(s)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const leg = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      // Nach der Umarmung laufen Vater und Sohn zusammen.
      if (s.dist > HOME || (s.dist === HOME && s.mode === 'run')) sprite(`father${leg}`, s.x - 42, follower(s, 42))
      if (s.hurt && Math.floor(s.hurt / 5) % 2) return
      // Neue Kleider bekommt er erst zu Hause (Lk 15,22).
      sprite(`${s.dist > HUNGRY && s.dist < 20200 ? 'sonPoor' : 'son'}${leg}`, s.x, s.y)
    },
  }
}
