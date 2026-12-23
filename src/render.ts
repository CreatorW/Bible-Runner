import { BASE_Y, FIND_Y, GROUND, H, HANGING, HERO_H, HERO_X, IRIS, PARTNER_BEHIND, W, findHeights, follower, gust, iris, newGame, partnerY, platforms, type State } from './game.ts'
import { HORIZON, clamp, createPainter, hash, type Scene } from './paint.ts'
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
import { gideonScene } from './scenes/gideon.ts'
import { estherScene } from './scenes/esther.ts'
import { jobScene } from './scenes/job.ts'
import { lostSonScene } from './scenes/lostSon.ts'
import { deedView } from './scenes/deed.ts'
import { homeScene } from './scenes/home.ts'
import type { Name } from './sprites.ts'

export function createRenderer(canvas: HTMLCanvasElement, sprites: Record<Name, HTMLCanvasElement>, calm: boolean) {
  const painter = createPainter(canvas.getContext('2d')!, sprites, calm)
  const { g, box, sprite, view } = painter
  const scenes: Record<number, Scene> = { 1: creationScene(painter), 2: fallScene(painter), 3: noahScene(painter), 4: babelScene(painter), 5: abrahamScene(painter), 6: jacobScene(painter), 7: josephScene(painter), 8: exodusScene(painter), 9: sinaiScene(painter), 10: jerichoScene(painter), 11: ruthScene(painter), 12: davidScene(painter), 13: solomonScene(painter), 14: elijahScene(painter), 15: jonahScene(painter), 16: danielScene(painter), 17: nehemiahScene(painter), 18: nativityScene(painter), 19: ministryScene(painter), 20: jerusalemScene(painter), 21: crossScene(painter), 22: easterScene(painter), 23: pentecostScene(painter), 24: paulScene(painter), 25: newCreationScene(painter), 7.5: jobScene(painter), 10.5: gideonScene(painter), 16.5: estherScene(painter), 19.5: lostSonScene(painter) }
  const deed = deedView(painter)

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
      if (s.detour?.item) {
        sprite(s.detour.item, x - 8, spark.y - 8)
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

  /** Zeilen einer Fläche außerhalb eines gestuften Kreises. */
  function around(cx: number, cy: number, radius: number, color: string) {
    for (let y = Math.floor(view.top / 8) * 8 - 8; y < view.bottom; y += 8) {
      const half = Math.round(Math.sqrt(Math.max(0, radius ** 2 - (y + 4 - cy) ** 2)) / 8) * 8
      const left = Math.round(cx - half)
      box(color, -10, y, left + 10, 8)
      box(color, left + half * 2, y, W + 10 - left - half * 2, 8)
    }
  }

  function night(s: State) {
    const radius = 330 - Math.min(110, (s.frame - s.lit) * 0.3) + (calm ? 0 : Math.round(Math.sin(s.frame * 0.1) * 2))
    g.globalAlpha = 0.55
    for (const share of [1, 0.86, 0.72]) around(s.x + 20, 90, radius * share, '#0b0a20')
    g.globalAlpha = 1
  }

  function wind(s: State, color: string) {
    const strength = gust(s) / 3.5
    g.globalAlpha = 0.12 + strength * 0.2
    box(color, 0, view.top, W, view.bottom - view.top)
    // In der Böe sieht man weniger weit.
    for (let i = 0; i < 4; i++) box(color, 360 + i * 60, view.top, W, view.bottom - view.top)
    g.globalAlpha = 0.7
    for (let i = 0; i < 14 + strength * 40; i++) {
      const x = W - ((hash(i) * 900 + (calm ? 0 : s.frame) * (7 + hash(i + 50) * 9)) % (W + 80))
      box(color, x, view.top + hash(i + 200) * (GROUND - view.top), 10 + strength * 30, 2)
    }
    g.globalAlpha = 1
  }

  /** Die beiden Worte: oben zum Hineinspringen, unten zum Hineinlaufen. */
  function signs(s: State) {
    const pair = s.detour?.verse?.[s.word]
    if (!pair || !s.sign) return
    const x = HERO_X + s.sign.at - s.dist
    if (x > W + 120) return
    g.font = '20px Pixel'
    g.textAlign = 'center'
    for (const [i, y] of [[s.sign.up ? 0 : 1, 22], [s.sign.up ? 1 : 0, 98]]) {
      const w = Math.ceil(g.measureText(pair[i]).width / 2) * 2 + 20
      box('#181436', x - w / 2 - 2, y - 2, w + 4, 32)
      box('#fff3d0', x - w / 2, y, w, 28)
      box('#e9b44c', x - w / 2, y + 24, w, 4)
      g.fillStyle = '#181436'
      g.fillText(pair[i], Math.round(x), y + 18)
    }
    g.textAlign = 'left'
  }

  /** Die geheimen Türen schweben, bis eine gefunden ist. */
  function doors(s: State) {
    const at = s.chapter.extra?.at
    if (!at || at.length < 2 || s.extra) return
    for (const door of at) {
      const x = HERO_X + door - s.dist - 4
      if (x < -50 || x > W) continue
      g.globalAlpha = 0.25
      box('#b9f0ff', x - 8, FIND_Y - 18, 48, 60)
      g.globalAlpha = 1
      box('#4a3a86', x, FIND_Y - 6, 32, 42)
      box('#4a3a86', x + 4, FIND_Y - 12, 24, 6)
      box('#181436', x + 6, FIND_Y - 4, 20, 40)
      const shift = calm ? 0 : Math.floor(s.frame / 8) % 3
      for (let i = 0; i < 4; i++) box(['#fff3c4', '#b9f0ff', '#8a7ae0'][(i + shift) % 3], x + 10 + (i % 2) * 8, FIND_Y + i * 9, 4, 4)
    }
  }

  /** Sprite mit Laufbeinen, wenn es welche hat. */
  function runner(name: string, x: number, y: number, leg: 'A' | 'B') {
    const key = (name + leg in sprites ? name + leg : name) as Name
    const { width, height } = sprites[key]
    sprite(key, x + 20 - width / 2, y + HERO_H - height - (key === name && leg === 'A' ? 2 : 0))
  }

  function cast(s: State, front: () => void) {
    const { hero, crew = [], partner } = s.detour!
    const leg = !['caught', 'retry'].includes(s.mode) && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    crew.forEach((who, i) => runner(who, s.x - 36 * (i + 1), follower(s, 36 * (i + 1)), leg === 'A' ? 'B' : 'A'))
    if (partner) runner(partner, s.x - PARTNER_BEHIND, s.mode === 'run' ? partnerY(s) : BASE_Y, leg === 'A' ? 'B' : 'A')
    if (hero) runner(hero, s.x, s.y, leg)
    else front()
  }

  function draw(s: State) {
    const sub = s.extra
    if (s.mode === 'extra' && sub && s.modeFrame >= IRIS) {
      const { land = s.chapter, from, back } = sub.detour!
      const at = (dist: number) => from + (back ? -dist - 300 : dist)
      const base = land === s.chapter ? s : newGame(land)
      const { frame, x, y, vy, jumping, hurt, speed, camera, noteFrames, lead, chased, pits, steps, obstacles } = sub
      paint({
        ...base, frame, x, y, vy, jumping, hurt, speed, camera, noteFrames, lead, chased, pits, steps, obstacles, seaOpen: true,
        base: sub.base, mode: sub.mode === 'end' ? 'run' : sub.mode, dist: at(sub.dist), trail: sub.trail.map(t => ({ ...t, dist: at(t.dist) })),
      }, sub, s)
    } else paint(s.mode === 'extra' ? { ...s, mode: s.x > HERO_X ? 'end' : 'run' } : s, s)
    const open = iris(s)
    if (open >= 1) return
    const { x, y, detour } = s.mode === 'extra' && s.modeFrame >= IRIS ? sub! : s
    if (calm) {
      g.globalAlpha = 1 - open
      box('#181436', 0, view.top, W, view.bottom - view.top)
      g.globalAlpha = 1
    } else around(detour?.back ? W - x - 20 : x + 20, y + 24, open ** 2 * 700, '#181436')
  }

  /** `s` ist der Lauf in seiner Landschaft, `run` der Lauf mit eigenen Hindernissen. Beide sind nur im Extra verschieden. */
  function paint(s: State, run: State, level = s) {
    const scene = scenes[s.chapter.number]
    const camera = Math.round(s.camera)
    g.save()
    turn(s)
    g.translate(0, camera)
    view.top -= camera
    view.bottom -= camera
    scene.back(s)
    const { detour } = run
    if (detour?.night) {
      g.globalAlpha = detour.night
      box('#181a4a', 0, view.top, W, view.bottom - view.top)
      g.globalAlpha = 1
    }
    if (detour?.back) {
      // Der Hintergrund läuft rückwärts, davor ist alles gespiegelt.
      g.translate(W, 0)
      g.scale(-1, 1)
    }
    pits(run, scene.pit)
    for (const p of platforms(run)) if (p.x < W && p.x + p.w > 0) scene.platform?.(s, p)
    obstacles(run)
    sparks(run)
    finds(run)
    treasure(s)
    doors(run)
    if (detour?.waiting) {
      g.save()
      g.translate(HERO_X + detour.length + 414 - run.dist, 0)
      g.scale(-1, 1)
      sprite(`${detour.waiting}B`, 0, BASE_Y)
      g.restore()
    }
    g.save()
    if (s.mode === 'retry' && s.pits.length) {
      // Wer fällt, verschwindet in der Spalte und nicht vor dem Boden.
      g.beginPath()
      g.rect(0, view.top, W, GROUND - view.top)
      for (const { x, w } of s.pits) g.rect(x, HORIZON, w, view.bottom - HORIZON)
      g.clip()
    }
    if (detour) cast(run, () => scenes[level.chapter.number].front({ ...s, chapter: level.chapter, taps: level.taps }))
    // Bei jedem Handgriff bewegt sich die Figur ein wenig.
    else scene.front(s.mode === 'deed' && s.busy && !calm ? { ...s, y: s.y - 4 } : s)
    g.restore()
    if (s.mode === 'deed') deed(s)
    signs(run)
    if (detour?.wind) wind(run, detour.wind)
    if (detour?.night !== undefined) night(run)
    g.restore()
    view.top += camera
    view.bottom += camera
  }

  return { draw, resize, drawHome: homeScene(painter, draw) }
}
