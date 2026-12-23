import { findHeights, GROUND, H, HANGING, HERO_X, W, platforms, type State } from './game.ts'
import { HORIZON, clamp, createPainter, type Scene } from './paint.ts'
import { creationScene } from './scenes/creation.ts'
import { fallScene } from './scenes/fall.ts'
import { noahScene } from './scenes/noah.ts'
import { babelScene } from './scenes/babel.ts'
import { abrahamScene } from './scenes/abraham.ts'
import { jacobScene } from './scenes/jacob.ts'
import { ministryScene } from './scenes/ministry.ts'
import { crossScene } from './scenes/cross.ts'
import { newCreationScene } from './scenes/newCreation.ts'
import { paulScene } from './scenes/paul.ts'
import { pentecostScene } from './scenes/pentecost.ts'
import { easterScene } from './scenes/easter.ts'
import { jerusalemScene } from './scenes/jerusalem.ts'
import { nativityScene } from './scenes/nativity.ts'
import { nehemiahScene } from './scenes/nehemiah.ts'
import { danielScene } from './scenes/daniel.ts'
import { jonahScene } from './scenes/jonah.ts'
import { elijahScene } from './scenes/elijah.ts'
import { solomonScene } from './scenes/solomon.ts'
import { davidScene } from './scenes/david.ts'
import { ruthScene } from './scenes/ruth.ts'
import { jerichoScene } from './scenes/jericho.ts'
import { sinaiScene } from './scenes/sinai.ts'
import { josephScene } from './scenes/joseph.ts'
import { exodusScene } from './scenes/exodus.ts'
import { homeScene } from './scenes/home.ts'
import type { Name } from './sprites.ts'

export function createRenderer(canvas: HTMLCanvasElement, sprites: Record<Name, HTMLCanvasElement>, calm: boolean) {
  const painter = createPainter(canvas.getContext('2d')!, sprites, calm)
  const { g, box, sprite, view } = painter
  const scenes: Record<number, Scene> = { 1: creationScene(painter), 2: fallScene(painter), 3: noahScene(painter), 4: babelScene(painter), 5: abrahamScene(painter), 6: jacobScene(painter), 7: josephScene(painter), 8: exodusScene(painter), 9: sinaiScene(painter), 10: jerichoScene(painter), 11: ruthScene(painter), 12: davidScene(painter), 13: solomonScene(painter), 14: elijahScene(painter), 15: jonahScene(painter), 16: danielScene(painter), 17: nehemiahScene(painter), 18: nativityScene(painter), 19: ministryScene(painter), 20: jerusalemScene(painter), 21: crossScene(painter), 22: easterScene(painter), 23: pentecostScene(painter), 24: paulScene(painter), 25: newCreationScene(painter) }

  /** Passt die Zeichenfläche an die Bühne an. Liefert die Höhe der Bodenkante in Prozent. */
  function resize(width: number, height: number) {
    canvas.width = W
    canvas.height = Math.round((W * height) / width)
    view.top = -Math.round((canvas.height - H) * (height > width ? 0.5 : 0.35))
    view.bottom = canvas.height + view.top
    g.imageSmoothingEnabled = false
    g.translate(0, -view.top)
    return ((H - view.top) / canvas.height) * 100
  }

  /** Spalten im Boden. */
  function pits(s: State, color = '#171029') {
    for (const { x, w } of s.pits) {
      box(color, x, HORIZON, w, view.bottom - HORIZON)
      for (let i = 0, y = HORIZON + 4; y < view.bottom; i++, y += 10) {
        box('#5a4038', x - 2, y, 4 + (i % 3) * 4, 10)
        box('#5a4038', x + w - 2 - ((i + 1) % 3) * 4, y, 4 + ((i + 1) % 3) * 4, 10)
      }
    }
  }

  function obstacles(s: State) {
    for (const o of s.obstacles) {
      g.globalAlpha = o.dim ? clamp(1.25 - (o.x - s.x) / 220) * 0.85 + 0.15 : 1
      const flap = Math.floor(s.frame / 12) % 2 ? 'A' : 'B'
      if (o.kind === 'jars') {
        sprite('jar', o.x, o.y)
        sprite('jar', o.x + 18, o.y)
      } else if (HANGING.includes(o.kind)) {
        // Der Strang wiederholt sich nach oben, bis er aus dem Bild ragt.
        for (let y = o.y + o.h - 106; y > view.top - 106; y -= 88) sprite(o.kind as 'vine', o.x, y)
      } else if (o.kind === 'roller' || o.kind === 'log' || o.kind === 'barrel' || o.kind === 'tumbleweed' || o.kind === 'rockfall') {
        g.save()
        g.translate(Math.round(o.x) + 16, o.y + 16)
        g.rotate((-Math.floor(s.frame / 6) % 4) * (Math.PI / 2))
        sprite(o.kind, -16, -16)
        g.restore()
      } else if (o.kind === 'bucket' && o.hop !== undefined) {
        box('#5b3a2e', o.x + 9, view.top, 2, o.y - view.top)
        sprite('bucket', o.x, o.y)
      } else if (o.kind === 'sheep') sprite('lamb', o.x, o.y)
      else sprite(o.kind === 'bird' || o.kind === 'raven' ? `${o.kind}${flap}` : o.kind, o.x, o.y)
    }
    g.globalAlpha = 1
  }

  function finds(s: State) {
    s.chapter.finds.forEach((find, i) => {
      const x = HERO_X + find.at - s.dist
      if (s.found[i] || x < -30 || x > W) return
      for (const height of findHeights(find)) {
        const y = height + (calm ? 0 : Math.round(Math.sin(s.frame * 0.08)) * 2)
        g.globalAlpha = 0.3
        box('#ffe08a', x - 6, y - 2, 36, 28)
        box('#ffe08a', x - 2, y - 6, 32, 36)
        g.globalAlpha = 1
        sprite(find.sprite, x, y)
      }
    })
  }

  function sparks(s: State) {
    // Worte zeichnet ihre Szene selbst.
    if (s.chapter.words) return
    for (const spark of s.sparks) {
      const x = HERO_X + spark.at - s.dist
      if (spark.got || x < -10 || x > W) continue
      if (s.chapter.gaps) {
        box('#8f7a68', x - 4, spark.y - 1, 16, 12)
        box('#e9d6ac', x - 4, spark.y - 1, 16, 9)
        box('#fff1cc', x - 4, spark.y - 1, 16, 3)
        continue
      }
      if (s.chapter.ration) {
        for (const [dx, dy] of [[-8, 4], [0, 0], [6, 6], [12, 2], [-2, 8]]) box(dx % 4 ? '#e8dcc0' : '#fffaf0', x + dx, spark.y + dy, 8, 4)
        continue
      }
      if (s.chapter.sparkName === 'Korn' || s.chapter.loop) {
        sprite('grain', x - 8, spark.y - 8)
        continue
      }
      const big = !calm && Math.floor(s.frame / 10 + spark.at) % 3 === 0
      box('#e9a03c', x - 2, spark.y, 12, 8)
      box('#e9a03c', x, spark.y - 2, 8, 12)
      box('#fff3c4', x + (big ? 0 : 2), spark.y + (big ? 0 : 2), big ? 8 : 4, big ? 8 : 4)
    }
  }

  /** Schatztruhe am Ziel. Daraus steigt erst das Zeichen des Kapitels, dann das Kreuz auf. */
  function treasure(s: State) {
    if (s.mode !== 'end' || s.chapter.walk) return
    sprite(s.page ? 'treasureOpen' : 'treasure', 544, GROUND - 30)
    if (!s.page) return
    g.globalAlpha = 0.35
    box('#fff3d0', 548, view.top, 32, 114 - view.top)
    box('#fff3d0', 540, view.top, 48, 90 - view.top)
    g.globalAlpha = 1
    if (s.page < s.chapter.treasure.length) return sprite(s.chapter.treasureSprite!, 552, 66)
    box('#8d5a34', 560, 44, 8, 54)
    box('#8d5a34', 546, 58, 36, 8)
  }

  /** Wer falsch herum läuft, läuft nach links. Beim Umkehren klappt das Bild wie eine Buchseite um. */
  function turn({ dist, chapter: { leftUntil } }: State) {
    if (!leftUntil || dist > leftUntil + 350) return
    const part = clamp((dist - leftUntil) / 350)
    const side = calm ? (part < 0.5 ? -1 : 1) : -Math.cos(part * Math.PI)
    box('#1c1026', 0, view.top, W, view.bottom - view.top)
    g.translate((W / 2) * (1 - side), 0)
    g.scale(side, 1)
  }

  function draw(s: State) {
    const scene = scenes[s.chapter.number]
    const camera = Math.round(s.camera)
    g.save()
    turn(s)
    g.translate(0, camera)
    view.top -= camera
    view.bottom -= camera
    scene.back(s)
    pits(s, scene.pit)
    for (const p of platforms(s)) if (p.x < W && p.x + p.w > 0) scene.platform?.(s, p)
    obstacles(s)
    sparks(s)
    finds(s)
    treasure(s)
    g.save()
    if (s.mode === 'retry' && s.pits.length) {
      // Wer fällt, verschwindet in der Spalte und nicht vor dem Boden.
      g.beginPath()
      g.rect(0, view.top, W, GROUND - view.top)
      for (const { x, w } of s.pits) g.rect(x, HORIZON, w, view.bottom - HORIZON)
      g.clip()
    }
    scene.front(s)
    g.restore()
    g.restore()
    view.top += camera
    view.bottom += camera
  }

  return { draw, resize, drawHome: homeScene(painter, draw) }
}
