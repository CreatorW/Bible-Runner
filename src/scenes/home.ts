import { creation } from '../chapters/creation.ts'
import { exodus } from '../chapters/exodus.ts'
import { fall } from '../chapters/fall.ts'
import { H, W, newGame, type State } from '../game.ts'
import { DAWN, HORIZON, NIGHT, hash, mix, type Painter } from '../paint.ts'

/** Startbild: sechs hochkante Szenen nebeneinander, auf hohen Bildschirmen in zwei Reihen. */
export function homeScene(painter: Painter, draw: (s: State) => void) {
  const { g, calm, view, box, bands, stars, ground, sprite } = painter
  // Ohne Hauptfigur (x außerhalb): Hier zählt nur das Bild.
  const garden = { ...newGame({ ...creation, finds: [] }), mode: 'run' as const, sparks: [], x: -300, dist: 17950 }
  const tree = { ...newGame(fall), x: -300 }
  const sea = { ...newGame({ ...exodus, finds: [] }), mode: 'run' as const, seaOpen: true }

  function waves(frame: number, top: number, color: string) {
    for (let i = 0; i <= W / 16; i++) {
      const y = top + Math.round(Math.sin(i * 0.8 + (calm ? 0 : frame * 0.05)) * 2) * 2
      box(color, i * 16, y, 16, view.bottom - y)
      box('#d9f1f2', i * 16, y, 16, 2)
    }
  }

  function noah(frame: number) {
    bands(['#6f9fc8', '#93bcd8', '#bcd6e2', '#e6e6d4'])
    const colors = ['#d9534a', '#ef9a45', '#f5d765', '#69b36a', '#4a8fd0', '#7a66b8']
    for (let x = -150; x < 150; x += 4) colors.forEach((color, i) => {
      const rise = (r: number) => Math.sqrt(Math.max(0, r * r - x * x))
      const top = rise(150 - i * 6)
      if (top) box(color, 430 + x, 160 - top, 4, Math.max(7, top - rise(144 - i * 6)))
    })
    waves(frame, 108, '#3f86b4')
    const y = 48 + (calm ? 0 : Math.round(Math.sin(frame * 0.04)) * 2)
    box('#6d4430', 170, y + 36, 190, 34)
    box('#6d4430', 182, y + 70, 166, 8)
    box('#8d5a34', 162, y + 30, 206, 10)
    box('#8d5a34', 206, y + 4, 118, 28)
    box('#b0713f', 198, y, 134, 6)
    for (let i = 0; i < 4; i++) box('#2d1c33', 216 + i * 28, y + 12, 12, 12)
    sprite('lamb', 174, y + 8)
    sprite('lion', 336, y + 8)
    for (let i = 0; i < 5; i++) box('#57351f', 178 + i * 36, y + 50, 24, 2)
    sprite(Math.floor(frame / 12) % 2 ? 'birdA' : 'birdB', 480 - (calm ? 0 : frame * 0.3), 30)
    waves(frame + 60, 126, '#2f6f9e')
  }

  function birth(frame: number) {
    bands(NIGHT.map(color => mix(color, color, 0)))
    stars(frame)
    // Der Stern über dem Stall
    g.globalAlpha = 0.16
    for (let i = 0; i < 5; i++) box('#fff3c4', 318 - i * 14, 26 + i * 20, 24 + i * 28, 20)
    g.globalAlpha = 1
    box('#ffe08a', 328, 4, 4, 34)
    box('#ffe08a', 314, 18, 32, 4)
    box('#fff8e0', 324, 14, 12, 12)
    ground(0, '#4b4a6b', '#8f86a8', -10, W + 10)
    box('#3a2430', 246, 66, 168, 60)
    box('#d99a4e', 256, 74, 148, 52)
    box('#f0c070', 286, 84, 88, 42)
    for (let i = 0; i < 12; i++) box('#8d5a34', 234 + i * 8, 66 - i * 3, 200 - i * 16, 4)
    box('#6d4430', 246, 66, 8, 66)
    box('#6d4430', 406, 66, 8, 66)
    sprite('womanB', 262, 88)
    g.save()
    g.translate(400, 0)
    g.scale(-1, 1)
    sprite('manB', 0, 88)
    g.restore()
    box('#8d5a34', 312, 120, 36, 10)
    box('#8d5a34', 316, 130, 4, 8)
    box('#8d5a34', 340, 130, 4, 8)
    box('#ffe08a', 310, 116, 40, 4)
    box('#fff8e8', 318, 110, 22, 8)
    box('#e0a878', 334, 108, 8, 8)
    sprite('lamb', 210, 114)
    sprite('lamb', 440, 114)
    sprite('lamb', 474, 118)
  }

  function easter(frame: number) {
    bands(DAWN.map(color => mix(color, [255, 236, 170], 0.25)))
    // Die Sonne geht auf
    for (let i = 0; i < 4; i++) {
      g.globalAlpha = 0.18
      box('#fff3c4', 96 - i * 16, 66 - i * 8, 48 + i * 32, 70)
    }
    g.globalAlpha = 1
    box('#fff0b8', 96, 86, 48, 40)
    box('#fff0b8', 104, 78, 32, 10)
    for (let i = 0; i < 9; i++) box('#9a6484', 196 - i * 12, 92 + i * 4, 70 + i * 24, 4)
    for (const [x, h] of [[206, 24], [228, 34], [252, 24]]) {
      box('#57351f', x, 94 - h, 4, h)
      box('#57351f', x - 6, 100 - h, 16, 4)
    }
    ground(0, '#8fae66', '#c6d68a', -10, W + 10)
    for (let i = 0; i < 9; i++) box(i & 1 ? '#a89a86' : '#9c8e7b', 390 - i * 5, 40 + i * 10, 130 + i * 10, 10)
    box('#2d1c33', 414, 74, 46, 58)
    box('#2d1c33', 420, 68, 34, 8)
    g.globalAlpha = calm ? 0.9 : 0.88 + Math.sin(frame * 0.06) * 0.1
    box('#fff3c4', 420, 78, 34, 54)
    g.globalAlpha = 1
    // Der weggerollte Stein
    box('#7d7063', 470, 88, 44, 44)
    box('#7d7063', 464, 96, 56, 28)
    box('#8f8272', 474, 94, 28, 26)
    sprite(!calm && Math.floor(frame / 5) % 2 ? 'womanA' : 'womanB', Math.min(350, 210 + frame), 92)
    for (let i = 0; i < 14; i++) box(['#f2708a', '#ffffff', '#ffd257'][i % 3], hash(i + 1) * 380, HORIZON + 6 + hash(i + 30) * 16, 4, 4)
  }

  /** `x` ist die Mitte des Ausschnitts. */
  const scenes: { x: number; paint: (frame: number) => void }[] = [
    { x: 182, paint: frame => draw({ ...garden, frame }) },
    { x: 348, paint: frame => draw({ ...tree, frame }) },
    { x: 350, paint: noah },
    { x: 132, paint: frame => draw({ ...sea, frame, dist: 22000 + ((calm ? 0 : frame * 4) % 2400) }) },
    { x: 330, paint: birth },
    { x: 440, paint: easter },
  ]

  return (frame: number) => {
    const { top, bottom } = view
    const rows = bottom - top > W ? 2 : 1
    const columns = scenes.length / rows
    const w = W / columns
    const h = (bottom - top) / rows
    const zoom = Math.max(1, w / 125)
    box('#fff3d0', 0, top, W, bottom - top)
    scenes.forEach(({ x, paint }, i) => {
      const column = i % columns
      const left = column * w
      const y0 = top + Math.floor(i / columns) * h
      g.save()
      // Schräger Schnitt in Pixelstufen
      g.beginPath()
      for (let y = 0; y < h; y += 8) {
        const shift = Math.round((0.5 - y / h) * 14) * 2
        const from = column ? left + shift + 2 : 0
        const to = column < columns - 1 ? left + w + shift - 2 : W
        g.rect(from, y0 + y, to - from, Math.min(8, h - (i + columns < scenes.length ? 4 : 0) - y))
      }
      g.clip()
      view.top = -Math.round((h / zoom - H) * 0.5)
      view.bottom = view.top + Math.ceil(h / zoom)
      g.translate(Math.round(left + w / 2 - x * zoom), Math.round(y0 - view.top * zoom))
      g.scale(zoom, zoom)
      paint(frame)
      g.restore()
    })
    Object.assign(view, { top, bottom })
    g.globalAlpha = 0.15
    box('#181436', 0, top, W, bottom - top)
    g.globalAlpha = 1
  }
}
