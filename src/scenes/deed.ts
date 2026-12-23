import { BASE_Y, CATCH_WINDOW, GROUND, W, deedOf, holdRoom, holdTarget, skips, watch, type State } from '../game.ts'
import type { Painter } from '../paint.ts'
import type { Name } from '../sprites.ts'

/** So weit wandern die Dinge je Bild auf den Ring zu. */
const PACE = 4
/** Hier endet die goldene Leiste oben und unten. */
const TOP = 24
const BOTTOM = 120

/** Zeichnet, was man beim Schlüsselmoment treffen, halten oder abwehren muss. */
export const deedView = ({ g, calm, box, sprite, sprites }: Painter) => {
  const frame = (color: string, x: number, y: number, w: number, h: number) => {
    for (const [dx, dy, fw, fh] of [[0, 0, w, 4], [0, h - 4, w, 4], [0, 0, 4, h], [w - 4, 0, 4, h]]) {
      box('#181436', x + dx - 2, y + dy - 2, fw + 4, fh + 4)
    }
    for (const [dx, dy, fw, fh] of [[0, 0, w, 4], [0, h - 4, w, 4], [0, 0, 4, h], [w - 4, 0, 4, h]]) box(color, x + dx, y + dy, fw, fh)
  }

  /** Mitte unten an der Stelle, damit große und kleine Bilder gleich stehen. */
  function put(name: Name, x: number, y: number) {
    const { width, height } = sprites[name]
    sprite(name, x - width / 2, y - height)
  }

  function progress(s: State, x: number) {
    box('#181436', x - 2, -8, 124, 12)
    box('#fff3d0', x, -6, 120, 8)
    box('#181436', x + 2, -4, 116, 4)
    box('#69b36a', x + 2, -4, Math.round(58 * s.progress) * 2, 4)
  }

  return (s: State) => {
    const deed = deedOf(s)
    const ring = s.x + 84
    progress(s, ring - 60)
    if (deed.kind === 'catch') {
      const near = s.queue.some(({ at }) => Math.abs(at - s.modeFrame) <= CATCH_WINDOW)
      frame(near ? '#ffe08a' : '#ffffff', ring - 28, BASE_Y - 6, 56, 58)
      for (const { item, at } of s.queue) {
        const x = ring + (at - s.modeFrame) * PACE
        if (x > W + 30) continue
        const what = deed.items[item]
        const wrong = skips(deed, item)
        if (!wrong) {
          g.globalAlpha = 0.35
          box('#ffe08a', x - 22, BASE_Y, 44, 46)
          g.globalAlpha = 1
        }
        put(typeof what === 'object' ? what.skip : what, x, GROUND - 4)
        // Was man nicht antippen darf, trägt zusätzlich ein Kreuz.
        if (wrong) for (let i = 0; i < 5; i++) for (const dx of [i, 4 - i]) box('#d8433f', x - 10 + dx * 4, BASE_Y - 18 + i * 4, 4, 4)
      }
    } else if (deed.kind === 'hold') {
      const y = (level: number) => BOTTOM - level * (BOTTOM - TOP)
      const [target, room] = [holdTarget(s), holdRoom(s)]
      box('#181436', ring - 12, TOP - 14, 24, BOTTOM - TOP + 28)
      box('#4a4270', ring - 8, TOP - 10, 16, BOTTOM - TOP + 20)
      const high = y(Math.min(1, target + room))
      box('#e9b44c', ring - 8, high, 16, y(Math.max(0, target - room)) - high)
      const inside = Math.abs(s.level - target) <= room
      // Der Zeiger ist schmal, damit der goldene Bereich sichtbar bleibt. Sein Bild steht daneben.
      box('#181436', ring - 16, y(s.level) - 5, 36, 10)
      box(inside ? '#fff3d0' : '#ff8a7e', ring - 14, y(s.level) - 3, 32, 6)
      box('#181436', ring + 18, y(s.level) - 16, 32, 32)
      put(deed.sprite, ring + 34, y(s.level) + 12)
    } else if (deed.kind === 'guard') {
      const { state, left } = watch(s)
      if (s.progress < 1) put(deed.sprite, ring - 34, GROUND - (s.busy > 6 ? 14 : 4))
      if (state !== 'sleep' && s.progress < 1) {
        const x = state === 'awake' ? ring + 60 : ring + 60 + left * 6
        put(deed.danger, x, GROUND)
        if (state === 'awake' || calm || s.frame % 12 < 8) {
          box('#181436', x - 6, BASE_Y - 30, 12, 26)
          box('#ff8a7e', x - 2, BASE_Y - 26, 4, 10)
          box('#ff8a7e', x - 2, BASE_Y - 12, 4, 4)
        }
      }
      // Beim Halten steht ein Schild vor der Figur.
      if (s.jumpHeld && state !== 'sleep') {
        box('#181436', s.x + 38, BASE_Y + 4, 14, 38)
        box('#a89a86', s.x + 40, BASE_Y + 6, 10, 34)
        box('#e9b44c', s.x + 43, BASE_Y + 18, 4, 10)
      }
    } else {
      // Es ruckelt bei jedem Tippen. Wer entgegenläuft, kommt dabei näher.
      put(deed.sprite, ring + (deed.near ? (1 - s.progress) * 330 - 30 : s.busy && !calm ? 4 : 0), GROUND - (deed.near ? 0 : 4 + Math.round(s.progress * 10) * 2))
      if (s.busy && !deed.near) for (const [dx, dy] of [[-26, -30], [22, -34], [-20, -46], [18, -14]]) box('#ffe08a', ring + dx, GROUND + dy, 4, 4)
    }
  }
}
