// Spielregeln ohne Browser: ein Aufruf von step() ist 1/60 Sekunde.
// Physik, Tempo und Abstände folgen dem Chrome-Dino-Spiel.

import type { Chapter, Line } from './chapter.ts'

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

/** Dauer der Meeresteilung. */
export const PART_FRAMES = 200

/** Fundstücke schweben so hoch, dass man nur im Sprung herankommt. */
export const FIND_Y = 58
export const FIND_SIZE = 24
const NOTE_FRAMES = 200
/** So oft tippt man bei der Handlung zum Mitmachen. */
export const ACTION_TAPS = 3
export const MAX_SCORE = 1000

export type Kind = 'jar' | 'jars' | 'bricks' | 'pillar' | 'bush' | 'rock' | 'boulder' | 'coral' | 'tallCoral' | 'bird' | 'fish' | 'vine' | 'thornVine' | 'thistle' | 'thorns'
const SIZE: Record<Kind, [w: number, h: number]> = {
  jar: [18, 34], jars: [36, 34], bricks: [32, 28], pillar: [26, 50],
  bush: [30, 34], rock: [36, 26], boulder: [32, 48],
  coral: [28, 34], tallCoral: [26, 50],
  bird: [46, 28], fish: [46, 24],
  vine: [30, 106], thornVine: [30, 106], thistle: [28, 34], thorns: [30, 48],
}
/** Ranken hängen vom oberen Rand herab, darunter kann man sich nur ducken. */
const HANGING: Kind[] = ['vine', 'thornVine']

export type Obstacle = { kind: Kind; x: number; y: number; w: number; h: number; gap: number }
export type Mode = 'title' | 'run' | 'quiz' | 'parting' | 'caught' | 'end'
export type Event = 'jump' | 'stumble' | 'caught' | 'checkpoint' | 'chase' | 'part' | 'stuck' | 'end' | 'paint' | 'find' | 'right' | 'wrong' | 'treasure' | 'spark'
export type Input = { jump: boolean; duck: boolean }

export type Spark = { at: number; y: number; got: boolean }

export type State = {
  chapter: Chapter
  mode: Mode
  /** Aktuelle Zeile des Einstiegsdialogs. */
  line: number
  taps: number
  found: boolean[]
  sparks: Spark[]
  question: number
  wrong: boolean
  /** Fragen, die im ersten Versuch richtig waren. */
  solved: number
  /** Hinweis nach Fundstück oder Antwort. Solange er steht, läuft alles langsamer. */
  note: Line | null
  noteFrames: number
  /** Ende: 0 geschlossene Truhe, dann die Seiten des Schatzes, zuletzt das Ergebnis. */
  page: number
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

export function newGame(chapter: Chapter, seed = 1): State {
  return {
    chapter, sparks: (chapter.sparks ?? []).flatMap(sparkRow),
    mode: 'title', line: 0, taps: 0, found: chapter.finds.map(() => false), question: 0, wrong: false, solved: 0,
    note: null, noteFrames: 0, page: 0, frame: 0, modeFrame: 0, dist: 0, speed: START_SPEED, lead: 100,
    chased: false, seaOpen: false, x: HERO_X, y: BASE_Y, vy: 0, jumping: false, ducking: false,
    jumpHeld: false, jumpBuffer: 0, hurt: 0, stumbles: 0, obstacles: [], trail: [],
    checkpoint: { dist: 0, speed: START_SPEED }, events: [], seed,
  }
}

/** Fünf Funken entlang einer Sprungkurve. */
const sparkRow = (center: number): Spark[] =>
  [78, 58, 48, 58, 78].map((y, i) => ({ at: center + (i - 2) * 28, y, got: false }))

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
  Object.assign(s, { lead: 100, chased: false, y: BASE_Y, vy: 0, jumping: false, ducking: false, jumpBuffer: 0, hurt: 0, noteFrames: 0 })
  s.obstacles = []
  s.trail = []
  setMode(s, 'run')
}

export function step(s: State, input: Input) {
  s.events = []
  s.frame++
  s.modeFrame++
  const { intro, treasure } = s.chapter
  const pressed = input.jump && !s.jumpHeld
  s.jumpHeld = input.jump

  switch (s.mode) {
    case 'title':
      if (!pressed) return
      if (intro[s.line].action) {
        s.events.push('paint')
        if (++s.taps < ACTION_TAPS) return
      }
      if (s.line === intro.length - 1) setMode(s, 'run')
      else s.line++
      return
    case 'quiz':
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
      if (pressed && s.modeFrame > 180 && s.page <= treasure.length) {
        s.page++
        s.events.push(s.page > treasure.length ? 'end' : 'treasure')
      }
      return
  }

  if (pressed) s.jumpBuffer = 7
  else if (s.jumpBuffer > 0) s.jumpBuffer--
  moveHero(s, input)
  moveWorld(s)
}

export function answer(s: State, choice: number) {
  // Wer noch mitten im Tippen ist, soll nicht aus Versehen antworten.
  if (s.mode !== 'quiz' || s.modeFrame < 30) return
  const { right, yes, parts } = s.chapter.questions[s.question]
  if (choice !== right) {
    s.wrong = true
    s.events.push('wrong')
    return
  }
  if (!s.wrong) s.solved++
  s.wrong = false
  s.note = yes
  s.events.push('right')
  if (parts) {
    setMode(s, 'parting')
    s.events.push('part')
  } else {
    s.noteFrames = NOTE_FRAMES
    setMode(s, 'run')
  }
}

export function score(s: State) {
  const finds = s.found.filter(Boolean).length * 100
  const action = s.taps === ACTION_TAPS ? 100 : 0
  const steady = s.mode === 'end' ? Math.max(0, 100 - s.stumbles * 20) : 0
  const sparks = Math.floor((100 * s.sparks.filter(k => k.got).length) / s.sparks.length)
  return finds + action + s.solved * 100 + (s.sparks.length ? sparks : steady)
}

/** Tempo der Welt: langsamer nach einem Stolperer und solange ein Hinweis steht. */
export const velocity = (s: State) => s.speed * (s.hurt > 45 || s.noteFrames > 0 ? 0.6 : 1)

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
  const { sections, chase } = s.chapter
  const before = s.dist
  const passed = (d: number) => before < d && s.dist >= d
  const v = velocity(s)
  s.dist += v
  s.speed = Math.min(MAX_SPEED, s.speed + ACCELERATION)
  if (s.hurt > 0) s.hurt--
  if (s.noteFrames > 0) s.noteFrames--

  s.trail.push({ dist: s.dist, y: s.y, ducking: s.ducking })
  if (s.trail.length > 60) s.trail.shift()

  for (const o of s.obstacles) o.x -= v
  s.obstacles = s.obstacles.filter(o => o.x + o.w > 0)
  spawn(s)

  collect(s)

  if (chase) {
    if (chase.from.some(passed)) {
      s.chased = true
      s.lead = 60
      s.events.push('chase')
    }
    if (passed(chase.until)) s.events.push('stuck')
    s.lead = Math.min(100, s.lead + (s.dist > chase.until ? 0.3 : 0.05))
  }

  if (!s.hurt && s.obstacles.some(o => hits(s, o))) {
    s.hurt = 75
    s.stumbles++
    s.events.push('stumble')
    if (chase && s.chased && s.dist < chase.until) s.lead -= STUMBLE_COST
    if (s.lead <= 0) {
      s.lead = 0
      s.events.push('caught')
      return setMode(s, 'caught')
    }
  }

  const section = sections.findIndex(({ end }) => passed(end))
  if (section < 0) return
  const { end } = sections[section]
  if (section < s.chapter.questions.length) return ask(s, section, end)
  stop(s, end, 'end')
  s.events.push('end')
}

function ask(s: State, question: number, dist: number) {
  s.checkpoint = { dist, speed: s.speed }
  s.question = question
  stop(s, dist, 'quiz')
  s.events.push('checkpoint')
}

function collect(s: State) {
  for (const spark of s.sparks) {
    const x = HERO_X + spark.at - s.dist
    if (spark.got || x > s.x + 38 || x + 8 < s.x || s.y > spark.y + 8 || s.y + HERO_H < spark.y) continue
    spark.got = true
    s.events.push('spark')
  }
  s.chapter.finds.forEach((find, i) => {
    const x = HERO_X + find.at - s.dist
    if (s.found[i] || x > s.x + 38 || x + FIND_SIZE < s.x || s.ducking || s.y > FIND_Y + FIND_SIZE) return
    s.found[i] = true
    s.note = find
    s.noteFrames = NOTE_FRAMES
    s.events.push('find')
  })
}

function stop(s: State, dist: number, mode: 'quiz' | 'end') {
  s.dist = dist
  s.noteFrames = 0
  s.chased = false
  s.lead = 100
  s.hurt = 0
  s.ducking = false
  s.y = BASE_Y
  s.vy = 0
  s.jumping = false
  setMode(s, mode)
}

function spawn(s: State) {
  const { obstacles, sections, finds } = s.chapter
  if (!obstacles) return
  const last = s.obstacles.at(-1)
  if (last && last.x + last.w + last.gap > W) return
  const arrival = s.dist + W - HERO_X // hier trifft das Hindernis auf Mose
  const section = sections.findIndex(({ end }) => s.dist < end)
  if (section < 0) return
  // Ruhe nach einem Kontrollpunkt und vor dem nächsten Abschnitt.
  if (arrival < s.checkpoint.dist + 800 || arrival > sections[section].end - 420) return
  // Platz zum Landen, Springen und wieder Landen rund um ein Fundstück.
  if (finds.some(f => arrival > f.at - 400 && arrival < f.at + 400)) return

  // Zu Beginn nur Sprünge, geduckt wird erst nach der Eingewöhnung.
  const kinds = obstacles[section].filter(k => (k !== 'bird' && !HANGING.includes(k)) || s.dist > 2500)
  const kind = kinds[Math.floor(random(s) * kinds.length)]
  const [w, h] = SIZE[kind]
  const flying = kind === 'bird' || kind === 'fish'
  const y = HANGING.includes(kind) ? 0 : !flying ? GROUND - h : random(s) < 0.65 ? 106 - h : 130 - h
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
