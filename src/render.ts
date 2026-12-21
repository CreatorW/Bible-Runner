import { FIND_Y, GROUND, HERO_X, W, type State } from './game.ts'
import { createPainter, type Scene } from './paint.ts'
import { creationScene } from './scenes/creation.ts'
import { fallScene } from './scenes/fall.ts'
import { exodusScene } from './scenes/exodus.ts'
import { homeScene } from './scenes/home.ts'
import type { Name } from './sprites.ts'

export function createRenderer(canvas: HTMLCanvasElement, sprites: Record<Name, HTMLCanvasElement>, calm: boolean) {
  const painter = createPainter(canvas.getContext('2d')!, sprites, calm)
  const { g, box, sprite } = painter
  const scenes: Record<number, Scene> = { 1: creationScene(painter), 2: fallScene(painter), 8: exodusScene(painter) }

  function obstacles(s: State) {
    for (const o of s.obstacles) {
      const flap = Math.floor(s.frame / 12) % 2 ? 'A' : 'B'
      if (o.kind === 'jars') {
        sprite('jar', o.x, o.y)
        sprite('jar', o.x + 18, o.y)
      } else sprite(o.kind === 'bird' ? `bird${flap}` : o.kind, o.x, o.y)
    }
  }

  function finds(s: State) {
    s.chapter.finds.forEach((find, i) => {
      const x = HERO_X + find.at - s.dist
      if (s.found[i] || x < -30 || x > W) return
      const y = FIND_Y + (calm ? 0 : Math.round(Math.sin(s.frame * 0.08)) * 2)
      g.globalAlpha = 0.3
      box('#ffe08a', x - 6, y - 2, 36, 28)
      box('#ffe08a', x - 2, y - 6, 32, 36)
      g.globalAlpha = 1
      sprite(find.sprite, x, y)
    })
  }

  function sparks(s: State) {
    for (const spark of s.sparks) {
      const x = HERO_X + spark.at - s.dist
      if (spark.got || x < -10 || x > W) continue
      const big = !calm && Math.floor(s.frame / 10 + spark.at) % 3 === 0
      box('#e9a03c', x - 2, spark.y, 12, 8)
      box('#e9a03c', x, spark.y - 2, 8, 12)
      box('#fff3c4', x + (big ? 0 : 2), spark.y + (big ? 0 : 2), big ? 8 : 4, big ? 8 : 4)
    }
  }

  /** Schatztruhe am Ziel. Daraus steigt erst das Zeichen des Kapitels, dann das Kreuz auf. */
  function treasure(s: State) {
    if (s.mode !== 'end') return
    sprite(s.page ? 'treasureOpen' : 'treasure', 544, GROUND - 30)
    if (!s.page) return
    g.globalAlpha = 0.35
    box('#fff3d0', 548, 0, 32, 114)
    box('#fff3d0', 540, 0, 48, 90)
    g.globalAlpha = 1
    if (s.page < s.chapter.treasure.length) return sprite(s.chapter.treasureSprite, 552, 66)
    box('#8d5a34', 560, 44, 8, 54)
    box('#8d5a34', 546, 58, 36, 8)
  }

  function draw(s: State) {
    const scene = scenes[s.chapter.number]
    scene.back(s)
    obstacles(s)
    sparks(s)
    finds(s)
    treasure(s)
    scene.front(s)
  }

  return { draw, drawHome: homeScene(painter, draw) }
}
