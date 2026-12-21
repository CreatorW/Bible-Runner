// Spielregeln ohne Browser: ein Aufruf von step() ist 1/60 Sekunde.
// Physik, Tempo und Abstände folgen dem Chrome-Dino-Spiel.

import { INTRO } from './story.ts'

export const W = 600
export const H = 150
export const GROUND = 140
export const HERO_X = 150
export const HERO_H = 48
const BASE_Y = GROUND - HERO_H
const DUCK_H = 26

const GRAVITY = 0.6
const JUMP = -10
const DROP = -5
const RISE_MIN = 30
const RISE_MAX = 63
const START_SPEED = 6
const MAX_SPEED = 10 // Original 13, aber hier steht die Figur weiter rechts und sieht weniger Weg
const ACCELERATION = 0.001
const STUMBLE_COST = 34

/** Strecke in Pixeln, an der ein Abschnitt beginnt. */
export const DESERT = 7000
export const SEA = 17000
export const STUCK = 27000
export const END = 31000
const CHASE = [DESERT + 1500, SEA + 2500]

/** Bildschirm-x von Ufer und Gegenufer, wenn die Welt dort anhält. */
export const SHORE_X = 230
export const PART_FRAMES = 200

export type Kind = 'jar' | 'jars' | 'bricks' | 'pillar' | 'bush' | 'rock' | 'boulder' | 'coral' | 'tallCoral' | 'bird' | 'fish'
const SIZE: Record<Kind, [w: number, h: number]> = {
  jar: [18, 34], jars: [36, 34], bricks: [32, 28], pillar: [26, 50],
  bush: [30, 34], rock: [36, 26], boulder: [32, 48],
  coral: [28, 34], tallCoral: [26, 50],
  bird: [46, 28], fish: [46, 24],
}
const KINDS: Kind[][] = [
  ['jar', 'jars', 'bricks', 'pillar', 'bird'],
  ['bush', 'rock', 'boulder', 'bird'],
  ['coral', 'tallCoral', 'fish', 'fish'],
]

export type Obstacle = { kind: Kind; x: number; y: number; w: number; h: number; gap: number }
export type Mode = 'title' | 'run' | 'shore' | 'parting' | 'caught' | 'end'
export type Event = 'jump' | 'stumble' | 'caught' | 'checkpoint' | 'chase' | 'shore' | 'part' | 'stuck' | 'end'
export type Input = { jump: boolean; duck: boolean }

export type State = {
  mode: Mode
  /** Aktuelle Zeile des Einstiegsdialogs. */
  line: number
  frame: number
  /** Frames seit dem letzten Moduswechsel. */
  modeFrame: number
  dist: number
  speed: number
  /** Vorsprung vor den Streitwagen, 0 bis 100. */
  lead: number
  chased: boolean
  seaOpen: boolean
  x: number
  y: number
  vy: number
  jumping: boolean
  ducking: boolean
  jumpHeld: boolean
  jumpBuffer: number
  hurt: number
  stumbles: number
  obstacles: Obstacle[]
  /** Moses Haltung je zurückgelegter Strecke: Das Volk springt und duckt sich an derselben Stelle. */
  trail: { dist: number; y: number; ducking: boolean }[]
  checkpoint: { dist: number; speed: number }
  events: Event[]
  seed: number
}

export function newGame(seed = 1): State {
  return {
    mode: 'title', line: 0, frame: 0, modeFrame: 0, dist: 0, speed: START_SPEED, lead: 100,
    chased: false, seaOpen: false, x: HERO_X, y: BASE_Y, vy: 0, jumping: false, ducking: false,
    jumpHeld: false, jumpBuffer: 0, hurt: 0, stumbles: 0, obstacles: [], trail: [],
    checkpoint: { dist: 0, speed: START_SPEED }, events: [], seed,
  }
}

/** 0 Ägypten, 1 Wüste, 2 Meeresgrund */
export const sectionAt = (dist: number) => (dist < DESERT ? 0 : dist < SEA ? 1 : 2)

function random(s: State) {
  s.seed = (s.seed + 0x6d2b79f5) | 0
  let t = Math.imul(s.seed ^ (s.seed >>> 15), 1 | s.seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

function setMode(s: State, mode: Mode) {
  s.mode = mode
  s.modeFrame = 0
}

function restart(s: State) {
  s.dist = s.checkpoint.dist
  s.speed = s.checkpoint.speed
  Object.assign(s, { lead: 100, chased: false, y: BASE_Y, vy: 0, jumping: false, ducking: false, jumpBuffer: 0, hurt: 0 })
  s.obstacles = []
  s.trail = []
  setMode(s, 'run')
}

export function step(s: State, input: Input) {
  s.events = []
  s.frame++
  s.modeFrame++
  const pressed = input.jump && !s.jumpHeld
  s.jumpHeld = input.jump

  switch (s.mode) {
    case 'title':
      if (pressed && ++s.line === INTRO.length) setMode(s, 'run')
      return
    case 'shore':
      if (pressed && s.modeFrame > 40) {
        setMode(s, 'parting')
        s.events.push('part')
      }
      return
    case 'parting':
      if (s.modeFrame >= PART_FRAMES) {
        s.seaOpen = true
        s.checkpoint = { dist: s.dist, speed: s.speed }
        s.trail = []
        setMode(s, 'run')
      }
      return
    case 'caught':
      if (s.modeFrame > 150 || (pressed && s.modeFrame > 40)) restart(s)
      return
    case 'end':
      s.x = Math.min(s.x + 3, 480)
      return
  }

  if (pressed) s.jumpBuffer = 7
  else if (s.jumpBuffer > 0) s.jumpBuffer--
  moveHero(s, input)
  moveWorld(s)
}

function moveHero(s: State, input: Input) {
  if (!s.jumping && s.jumpBuffer > 0) {
    s.jumping = true
    s.jumpBuffer = 0
    s.vy = JUMP - s.speed / 10
    s.events.push('jump')
  }
  s.ducking = input.duck && !s.jumping
  if (!s.jumping) return

  // Ducken in der Luft lässt schneller fallen, wie im Original.
  if (input.duck && s.vy < 1) s.vy = 1
  s.y += s.vy * (input.duck ? 3 : 1)
  s.vy += GRAVITY
  const rise = BASE_Y - s.y
  if (s.vy < DROP && (rise > RISE_MAX || (rise > RISE_MIN && !input.jump))) s.vy = DROP
  if (s.y >= BASE_Y) {
    s.y = BASE_Y
    s.vy = 0
    s.jumping = false
  }
}

function moveWorld(s: State) {
  const before = s.dist
  const passed = (d: number) => before < d && s.dist >= d
  // Kurz nach einem Stolperer läuft alles langsamer.
  const v = s.speed * (s.hurt > 45 ? 0.6 : 1)
  s.dist += v
  s.speed = Math.min(MAX_SPEED, s.speed + ACCELERATION)
  if (s.hurt > 0) s.hurt--

  s.trail.push({ dist: s.dist, y: s.y, ducking: s.ducking })
  if (s.trail.length > 60) s.trail.shift()

  for (const o of s.obstacles) o.x -= v
  s.obstacles = s.obstacles.filter(o => o.x + o.w > 0)
  spawn(s)

  if (passed(DESERT)) {
    s.checkpoint = { dist: DESERT, speed: s.speed }
    s.events.push('checkpoint')
  }
  if (CHASE.some(passed)) {
    s.chased = true
    s.lead = 60
    s.events.push('chase')
  }
  if (passed(STUCK)) s.events.push('stuck')
  s.lead = Math.min(100, s.lead + (s.dist > STUCK ? 0.3 : 0.05))

  if (!s.hurt && s.obstacles.some(o => hits(s, o))) {
    s.hurt = 75
    s.stumbles++
    s.events.push('stumble')
    if (s.chased && s.dist < STUCK) s.lead -= STUMBLE_COST
    if (s.lead <= 0) {
      s.lead = 0
      s.events.push('caught')
      return setMode(s, 'caught')
    }
  }

  if (!s.seaOpen && s.dist >= SEA) stop(s, SEA, 'shore')
  else if (s.dist >= END) stop(s, END, 'end')
}

function stop(s: State, dist: number, mode: 'shore' | 'end') {
  s.dist = dist
  s.chased = false
  s.lead = 100
  s.hurt = 0
  s.ducking = false
  s.y = BASE_Y
  s.vy = 0
  s.jumping = false
  setMode(s, mode)
  s.events.push(mode)
}

function spawn(s: State) {
  const last = s.obstacles.at(-1)
  if (last && last.x + last.w + last.gap > W) return
  const arrival = s.dist + W - HERO_X // hier trifft das Hindernis auf Mose
  const section = sectionAt(s.dist)
  const sectionEnd = [DESERT, SEA, END][section]
  // Ruhe nach einem Kontrollpunkt und vor dem nächsten Abschnitt.
  if (arrival < s.checkpoint.dist + 800 || arrival > sectionEnd - 250) return

  // Zu Beginn nur Sprünge, geduckt wird erst nach der Eingewöhnung.
  const kinds = KINDS[section].filter(k => k !== 'bird' || s.dist > 2500)
  const kind = kinds[Math.floor(random(s) * kinds.length)]
  const [w, h] = SIZE[kind]
  const flying = kind === 'bird' || kind === 'fish'
  const y = !flying ? GROUND - h : random(s) < 0.65 ? 106 - h : 130 - h
  const minGap = w * s.speed + 120 * 0.6
  s.obstacles.push({ kind, x: W, y, w, h, gap: Math.max(210, minGap) * (1 + random(s) * 0.5) })
}

function hits(s: State, o: Obstacle) {
  const hero = s.ducking
    ? { x: s.x + 6, y: GROUND - DUCK_H + 2, w: 42, h: DUCK_H - 4 }
    : { x: s.x + 9, y: s.y + 4, w: 22, h: HERO_H - 6 }
  return hero.x < o.x + o.w - 4 && hero.x + hero.w > o.x + 4 && hero.y < o.y + o.h - 2 && hero.y + hero.h > o.y + 4
}

/** Haltung des Volkes, das `behind` Pixel hinter Mose läuft. */
export function follower(s: State, behind: number) {
  const upright = { y: BASE_Y, ducking: false }
  if (s.mode !== 'run' && s.mode !== 'caught') return upright
  return s.trail.findLast(t => t.dist <= s.dist - behind) ?? upright
}
