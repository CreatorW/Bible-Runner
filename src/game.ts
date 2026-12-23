// Spielregeln ohne Browser: ein Aufruf von step() ist 1/60 Sekunde.
// Physik, Tempo und Abstände folgen dem Chrome-Dino-Spiel.

import type { Chapter, Deed, Extra, Line } from './chapter.ts'

export const W = 600
export const H = 150
export const GROUND = 140
export const HERO_X = 150
export const HERO_H = 48
export const BASE_Y = GROUND - HERO_H

const GRAVITY = 0.6
const JUMP = -10
const DROP = -5
const RISE_MIN = 30
const RISE_MAX = 63
const START_SPEED = 6
const MAX_SPEED = 10 // Original 13, aber hier steht die Figur weiter rechts und sieht weniger Weg
const ACCELERATION = 0.001
/** Mit jedem Level beginnt der Lauf etwas schneller. */
const startSpeed = ({ pace, number }: Chapter) => pace?.[0].speed ?? START_SPEED + number * 0.05
const STUMBLE_COST = 34

/** Dauer der Meeresteilung. */
export const PART_FRAMES = 200

/** Jedes Stolpern kostet eins. Sind alle weg, hilft nur eine Bibelfrage. */
export const HEARTS = 3

/** Fundstücke schweben so hoch, dass man nur im Sprung herankommt. */
export const FIND_Y = 58
export const FIND_SIZE = 24
const NOTE_FRAMES = 200
/** So oft tippt man bei der Handlung zum Mitmachen. */
export const ACTION_TAPS = 3
export const MAX_SCORE = 1000

export type Kind = 'jar' | 'jars' | 'bricks' | 'pillar' | 'bush' | 'rock' | 'boulder' | 'coral' | 'tallCoral' | 'bird' | 'fish' | 'vine' | 'thornVine' | 'thistle' | 'thorns' | 'banner' | 'roller' | 'planks' | 'bucket' | 'stump' | 'log' | 'fountain' | 'ladder' | 'cart' | 'tumbleweed' | 'sack' | 'scorpion' | 'rockfall' | 'sheaf' | 'lionRun' | 'bear' | 'raven' | 'barrel' | 'blaze' | 'sheep' | 'wave' | 'crest' | 'stall' | 'whiteDove' | 'snake' | 'camel' | 'elephant' | 'cow' | 'thinCow' | 'net'
const SIZE: Record<Kind, [w: number, h: number]> = {
  jar: [18, 34], jars: [36, 34], bricks: [32, 28], pillar: [26, 50],
  bush: [30, 34], rock: [36, 26], boulder: [32, 48],
  coral: [28, 34], tallCoral: [26, 50],
  bird: [46, 28], fish: [46, 24],
  vine: [30, 80], thornVine: [30, 80], banner: [30, 80], thistle: [28, 34], thorns: [30, 48], roller: [32, 32],
  planks: [32, 26], bucket: [20, 28], stump: [28, 34], log: [32, 32], fountain: [24, 48], ladder: [30, 80], cart: [40, 30], tumbleweed: [32, 32], sack: [28, 32], scorpion: [32, 22], rockfall: [32, 32], sheaf: [28, 40], lionRun: [44, 32], bear: [44, 34], raven: [46, 28], barrel: [32, 32], blaze: [28, 40], sheep: [24, 24], wave: [36, 32], crest: [32, 48], stall: [44, 28], whiteDove: [24, 24], snake: [36, 20], camel: [32, 32], elephant: [36, 32], cow: [24, 24], thinCow: [24, 24], net: [24, 24],
}
/** Hängt von oben herab: Man läuft darunter durch und darf nur nicht springen. */
export const HANGING: Kind[] = ['vine', 'thornVine', 'banner', 'ladder']
/** Kommt manchmal entgegengerollt oder gelaufen. */
const ROLLING: Kind[] = ['roller', 'log', 'barrel', 'cart', 'scorpion', 'lionRun', 'bear', 'wave', 'tumbleweed']
/** Hüpft manchmal: Unter dem hohen läuft man durch, über das tiefe springt man. */
const HOPPING: Kind[] = ['bucket', 'sheep', 'tumbleweed']

export type Obstacle = { kind: Kind; x: number; y: number; w: number; h: number; gap: number; roll?: number; hop?: number; /** Im Dunkeln erst aus der Nähe zu sehen. */ dim?: boolean }
export type Mode = 'title' | 'run' | 'quiz' | 'parting' | 'sling' | 'still' | 'sneak' | 'serve' | 'deed' | 'caught' | 'retry' | 'rescue' | 'extra' | 'end'
export type Event = 'jump' | 'stumble' | 'caught' | 'checkpoint' | 'chase' | 'part' | 'stuck' | 'end' | 'paint' | 'find' | 'right' | 'wrong' | 'treasure' | 'spark'
export type Platform = { x: number; w: number; y: number }
export type Input = { jump: boolean }

export type Spark = { at: number; y: number; got: boolean }

export type State = {
  chapter: Chapter
  mode: Mode
  /** Aktuelle Zeile des Einstiegsdialogs. */
  line: number
  taps: number
  found: boolean[]
  sparks: Spark[]
  /** Schleuder: Bilder seit dem Wurf, Höhe beim Loslassen, Treffer und Fehlwürfe. */
  thrown: number
  aim: number
  hit: boolean
  misses: number
  /** Austeilen: je Gast 0 wartet, 1 satt, 2 verpasst, und Bilder, bis die Hand wieder frei ist. Beim Gehen: Bilder bis zum Stehenbleiben. */
  fed: number[]
  busy: number
  /** Schlüsselmoment: welcher, wie weit (0 bis 1), Höhe und Schwung beim Halten, Bilder außerhalb, und was noch kommt und wann. */
  deed: number
  progress: number
  level: number
  drift: number
  away: number
  queue: { item: number; at: number }[]
  /** Wettlauf: So viele Pixel ist der andere voraus, unter null liegt er hinten. */
  rival: number
  /** Runden auf dem Rundweg und was in den früheren gesammelt wurde. */
  laps: number
  gathered: number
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
  jumpHeld: boolean
  jumpBuffer: number
  hurt: number
  stumbles: number
  hearts: number
  /** So viele Bibelfragen gab es schon, damit immer eine andere kommt. */
  asked: number
  obstacles: Obstacle[]
  pits: { x: number; w: number; gap?: number }[]
  /** Getragene Steine, gelegte je Lücke und Bilder, bis der neueste liegt. */
  stones: number
  laid: number[]
  laying: number
  /** Trittsteine der laufenden kniffligen Stelle. */
  steps: Platform[]
  /** Höhe, von der aus gesprungen oder gelaufen wird. */
  base: number
  /** So weit ist das Bild nach unten geschoben, damit man oben weitersieht. */
  camera: number
  /** Laufende knifflige Stelle, sonst -1. */
  trick: number
  trickEnd: number
  /** Moses Haltung je zurückgelegter Strecke: Wer folgt, springt an derselben Stelle. */
  trail: { dist: number; y: number }[]
  checkpoint: { dist: number; speed: number; chased: boolean; trick: number }
  events: Event[]
  seed: number
  /** Der Lauf im Extra, sobald es begonnen hat, und das Bild, in dem es zu Ende war. */
  extra: State | null
  left: number
  /** Nur im Extra selbst: seine Angaben, das letzte aufgesammelte Licht und der Stand beim Vers. */
  detour: Extra | null
  lit: number
  word: number
  tries: number
  sign: { at: number; up: boolean } | null
}

export function newGame(chapter: Chapter, seed = 1, detour: Extra | null = null): State {
  return {
    chapter,
    sparks: chapter.words?.map(({ at }) => ({ at, y: 48, got: false })) ?? (chapter.sparks ?? []).flatMap(sparkRow).map(k => chapter.ration ? { ...k, y: GROUND - 10 } : k),
    mode: 'title', line: 0, taps: 0, found: chapter.finds.map(() => false), question: 0, wrong: false, solved: 0, laps: 0, gathered: 0, thrown: 0, aim: 0, hit: false, misses: 0, fed: (chapter.serve?.guests ?? []).map(() => 0), busy: 0, deed: -1, progress: 0, level: 0, drift: 0, away: 0, queue: [], rival: 70, stones: 0, laid: (chapter.gaps ?? []).map(() => 0), laying: 0,
    note: null, noteFrames: 0, page: 0, frame: 0, modeFrame: 0, dist: 0, speed: startSpeed(chapter), lead: 100,
    chased: false, seaOpen: false, x: HERO_X, y: BASE_Y, vy: 0, jumping: false,
    jumpHeld: false, jumpBuffer: 0, hurt: 0, stumbles: 0, hearts: HEARTS, asked: 0, obstacles: [], trail: [],
    pits: [], steps: [], base: BASE_Y, camera: 0, trick: -1, trickEnd: 0, checkpoint: { dist: 0, speed: startSpeed(chapter), chased: false, trick: -1 }, events: [], seed,
    extra: null, left: -IRIS, detour, lit: 0, word: 0, tries: 0, sign: null,
  }
}

/** So lange schließt und öffnet sich die Blende. */
export const IRIS = 36
const FAREWELL = 100
/** Der Lauf, der gerade zu sehen ist. */
export const current = (s: State) => s.mode === 'extra' ? s.extra! : s
const finish = (s: State) => s.chapter.sections.at(-1)!.end

function enterExtra(s: State) {
  const extra = s.chapter.extra!
  const { chased, lead } = s
  const chapter: Chapter = {
    finds: [], tricks: [], ...extra,
    number: (extra.land ?? s.chapter).number, scene: '', intro: [], questions: [], goal: extra.done, treasure: [],
    sections: [{ name: extra.title, end: extra.length }], obstacles: extra.obstacles && [extra.obstacles], extra: undefined,
  }
  // Bilder und Taste laufen weiter, damit Musik und Tippen nicht stocken.
  s.extra = { ...newGame(chapter, s.seed, extra), mode: 'run', frame: s.frame, lit: s.frame, jumpHeld: s.jumpHeld }
  stop(s, s.dist, 'extra')
  Object.assign(s, { chased, lead })
}

function runExtra(s: State, input: Input) {
  const sub = s.extra!
  if (s.modeFrame < IRIS) return void sub.frame++
  step(sub, input)
  s.events = sub.events.map(e => e === 'end' ? 'right' : e)
  if (sub.mode !== 'end' || sub.modeFrame < FAREWELL + IRIS) return
  s.left = s.frame
  if (s.dist === finish(s)) {
    s.page = 1
    s.events.push('treasure')
    return setMode(s, 'end')
  }
  s.note = sub.chapter.goal
  s.noteFrames = NOTE_FRAMES
  s.obstacles = []
  resume(s)
}
/** Von 0 (zu) bis 1 (offen). */
export function iris(s: State) {
  const sub = s.extra
  if (s.mode !== 'extra' || !sub) return Math.min(1, (s.frame - s.left) / IRIS)
  if (s.modeFrame < IRIS) return 1 - s.modeFrame / IRIS
  if (sub.mode === 'end' && sub.modeFrame > FAREWELL) return Math.max(0, 1 - (sub.modeFrame - FAREWELL) / IRIS)
  return Math.min(1, (s.modeFrame - IRIS) / IRIS)
}

/** So weit läuft der Begleiter hinterher, und so viele Bilder später springt er. */
export const PARTNER_BEHIND = 46
export const partnerY = (s: State) => s.trail.at(-13)?.y ?? BASE_Y

/** Zusätzliches Tempo der Hindernisse in einer Böe. */
export const gust = (s: State) => s.detour?.wind && s.trick < 0 ? Math.max(0, Math.sin(s.dist / 420)) * 3.5 : 0

/** Vom ersten Wort an hat man Zeit, sich den Vers zu merken. */
const VERSE_FROM = 1900
/** Beim Vers steht ein Wort oben und eins unten. Man springt oder läuft in das richtige. */
function spell(s: State) {
  const { verse } = s.detour!
  s.sign ??= { at: Math.max(s.dist + W + 100, VERSE_FROM), up: random(s) < 0.5 }
  const x = HERO_X + s.sign.at - s.dist - s.x
  const took = x > 28 ? '' : s.y < 50 ? 'up' : s.y > 62 ? 'down' : ''
  if (!took) return
  const right = (took === 'up') === s.sign.up
  s.sign = null
  s.events.push(right ? 'spark' : 'wrong')
  // Nach zwei falschen gibt es das Wort geschenkt.
  if (!right && ++s.tries < 2) return
  s.tries = 0
  if (++s.word < verse!.length) return
  stop(s, s.dist, 'end')
  s.events.push('end')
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

/** Kontrollpunkt: Hier geht es nach einem Fehler weiter. */
function secure(s: State, dist = s.dist, trick = -1) {
  s.checkpoint = { dist, speed: s.speed, chased: s.chased && dist < s.chapter.chase!.until, trick }
}

/** Nach einem Halt läuft es von hier aus weiter. */
function resume(s: State) {
  secure(s)
  s.trail = []
  setMode(s, 'run')
}

function restart(s: State) {
  const { dist, speed, chased, trick } = s.checkpoint
  Object.assign(s, { dist, speed, chased, lead: chased ? 60 : 100, y: BASE_Y, base: BASE_Y, vy: 0, jumping: false, jumpBuffer: 0, hurt: 0, noteFrames: 0 })
  s.obstacles = []
  s.pits = []
  s.steps = []
  s.trail = []
  s.trick = -1
  if (trick >= 0) startTrick(s, trick)
  setMode(s, s.hearts ? 'run' : 'rescue')
}

/** Ein Herz weniger. Das Extra ist ein Geschenk und kostet keine. */
function stumble(s: State) {
  s.stumbles++
  if (!s.detour) s.hearts--
  s.events.push('stumble')
}

/** Die Frage, mit der man alle Herzen zurückbekommt. */
export const rescueQuestion = (s: State) => s.chapter.rescue![s.asked % s.chapter.rescue!.length]

function rescue(s: State, choice: number) {
  if (s.wrong) return
  if (choice !== rescueQuestion(s).right) {
    s.wrong = true
    s.modeFrame = 0
    s.events.push('wrong')
    return
  }
  s.asked++
  s.hearts = HEARTS
  s.events.push('right')
  setMode(s, 'run')
}

/** Falsch geantwortet: Das Level beginnt ohne Einstieg von vorn. */
function startOver(s: State) {
  const { frame, taps, asked, jumpHeld } = s
  Object.assign(s, newGame(s.chapter, s.seed), { mode: 'run', frame, taps, asked: asked + 1, jumpHeld })
}

export function step(s: State, input: Input) {
  s.events = []
  s.frame++
  s.modeFrame++
  s.camera += (Math.max(0, BASE_Y - s.base - 66) - s.camera) * 0.08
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
    case 'rescue':
      if (s.wrong && pressed && s.modeFrame > 40) startOver(s)
      return
    case 'extra':
      return runExtra(s, input)
    case 'parting':
      if (s.modeFrame >= PART_FRAMES) {
        s.seaOpen = true
        resume(s)
      }
      return
    case 'sling':
      return throwStone(s, pressed)
    case 'still':
      return keepStill(s, pressed)
    case 'sneak':
      return sneak(s, input.jump)
    case 'serve':
      return serve(s, pressed)
    case 'deed':
      return act(s, input.jump, pressed)
    case 'caught':
      if (s.modeFrame > 150 || (pressed && s.modeFrame > 40)) restart(s)
      return
    case 'retry':
      // Wer in eine Spalte tritt, versinkt darin.
      if (s.pits.some(p => overPit(s, p))) s.y += 4
      if (s.modeFrame > 50) restart(s)
      return
    case 'end':
      if (!s.chapter.walk) s.x = Math.min(s.x + 3, 480)
      if (pressed && s.modeFrame > 180 && s.page === 0 && !s.extra && s.chapter.extra?.at[0] === s.dist) return enterExtra(s)
      if (pressed && s.modeFrame > 180 && s.page <= treasure.length) {
        s.page++
        if (!s.chapter.walk) s.events.push(s.page > treasure.length ? 'end' : 'treasure')
      }
      return
  }

  if (s.chapter.walk) return walk(s, input.jump)
  if (pressed) s.jumpBuffer = 7
  else if (s.jumpBuffer > 0) s.jumpBuffer--
  moveHero(s, input)
  moveWorld(s)
}

/** Gegangen wird, solange man hält. Ein Tippen reicht für ein paar Schritte. */
function walk(s: State, held: boolean) {
  if (held) s.busy = 24
  if (!s.busy) return
  s.busy--
  s.dist += s.speed
  const { end } = s.chapter.sections[0]
  if (s.dist >= end) stop(s, end, 'end')
}

/** Höhe von Goliats Stirn. */
export const SLING_TARGET = 60
/** Der Zielring wandert auf und ab, nach dem Wurf bleibt er stehen. */
export const aimY = (s: State) => s.thrown ? s.aim : 84 - Math.sin(s.modeFrame * 0.04) * 56

function throwStone(s: State, pressed: boolean) {
  if (!s.thrown) {
    // Der letzte Sprung soll kein Wurf werden.
    if (!pressed || s.modeFrame < 30) return
    s.aim = aimY(s)
    s.thrown = 1
    // Mit jedem Fehlwurf wird das Ziel etwas größer.
    s.hit = Math.abs(s.aim - SLING_TARGET) <= 12 + s.misses * 4
    s.events.push('jump')
    return
  }
  s.thrown++
  if (s.thrown === 18) s.events.push(s.hit ? 'right' : 'wrong')
  if (s.hit && s.thrown > 120) {
    s.note = s.chapter.sling!.hit
    s.noteFrames = NOTE_FRAMES
    resume(s)
  } else if (!s.hit && s.thrown > 70) {
    s.misses++
    s.stumbles++
    s.thrown = 0
    s.modeFrame = 0
  }
}

/** So lange dauert ein Abschnitt der Stille. */
export const STILL_FRAMES = 190
export const stillStage = (s: State) => Math.floor(s.modeFrame / STILL_FRAMES)

function keepStill(s: State, pressed: boolean) {
  const { stages, done } = s.chapter.still!
  if (s.noteFrames > 0) s.noteFrames--
  // Der letzte Sprung zählt nicht, und nach drei Fehlern geht es weiter, damit niemand stecken bleibt.
  else if (pressed && s.modeFrame > 40 && s.misses < 3) {
    s.misses++
    s.stumbles++
    s.note = s.chapter.still!.hush
    s.noteFrames = 80
    s.modeFrame = stillStage(s) * STILL_FRAMES
    s.events.push('wrong')
  }
  const stage = stillStage(s)
  if (stage === stages.length) {
    s.note = done
    s.noteFrames = NOTE_FRAMES
    s.events.push('right')
    resume(s)
  } else if (stage > 0 && stage < stages.length - 1 && s.modeFrame % STILL_FRAMES === 0) s.events.push('part')
}

/** So lange schlafen die Löwen jeweils. Danach reckt sich einer, dann ist er wach. */
const SLEEP = [150, 100, 170, 90, 130]
const WARN = 40
const AWAKE = 75
export function watch(s: State): { state: 'sleep' | 'warn' | 'awake'; left: number } {
  let left = s.modeFrame
  for (let i = 0; ; i++) {
    const sleep = SLEEP[i % SLEEP.length]
    if (left < sleep) return { state: 'sleep', left: sleep - left }
    left -= sleep
    if (left < WARN) return { state: 'warn', left: WARN - left }
    left -= WARN
    if (left < AWAKE) return { state: 'awake', left: AWAKE - left }
    left -= AWAKE
  }
}

function sneak(s: State, held: boolean) {
  const { to, caught, done } = s.chapter.sneak!
  if (s.noteFrames > 0) {
    s.noteFrames--
    return
  }
  if (held) return
  if (watch(s).state === 'awake') {
    // Nach drei Fehlern kostet es nichts mehr.
    if (s.misses++ < 3) s.stumbles++
    s.note = caught
    s.noteFrames = 90
    s.events.push('wrong')
    return
  }
  s.dist += 1.7
  if (s.dist < to) return
  s.note = done
  s.noteFrames = NOTE_FRAMES
  s.events.push('right')
  resume(s)
}

/** So lange greift die Hand nach dem Austeilen wieder in den Korb. Blindes Tippen lohnt sich darum nicht. */
export const SERVE_BUSY = 34
const REACH = 32

function serve(s: State, pressed: boolean) {
  const { to, guests, missed, done } = s.chapter.serve!
  s.dist += 2.6
  if (s.noteFrames > 0) s.noteFrames--
  if (s.busy > 0) s.busy--
  else if (pressed) {
    s.busy = SERVE_BUSY
    const guest = guests.findIndex((at, i) => !s.fed[i] && Math.abs(at - s.dist) <= REACH)
    if (guest >= 0) {
      s.fed[guest] = 1
      s.events.push('spark')
    }
  }
  const late = guests.findIndex((at, i) => !s.fed[i] && s.dist > at + REACH)
  if (late >= 0) {
    s.fed[late] = 2
    // Mehr als drei Verpasste kosten nichts mehr.
    if (s.misses++ < 3) s.stumbles++
    s.note = missed
    s.noteFrames = 70
    s.events.push('wrong')
  }
  if (s.dist < to) return
  s.note = done
  s.noteFrames = NOTE_FRAMES
  s.events.push('right')
  resume(s)
}

/** So nah muss ein Ding dem Ring sein, in Bildern. */
export const CATCH_WINDOW = 9
/** Leeres Tippen bindet die Hand länger, blindes Tippen lohnt sich darum nicht. */
const CATCH_BUSY = 40
const CATCH_BEATS = [100, 72, 90, 62]
/** So oft wird gearbeitet, bis es geschafft ist. */
const WORK = 22

export const deedOf = (s: State) => s.chapter.deeds![s.deed]
export const skips = (deed: Deed, item: number) => deed.kind === 'catch' && typeof deed.items[item] === 'object'

function beginDeed(s: State, deed: number) {
  stop(s, s.chapter.deeds![deed].at, 'deed')
  Object.assign(s, { deed, progress: 0, level: 0, drift: 0, away: 0, busy: 0, misses: 0 })
  const now = deedOf(s)
  let at = 110
  s.queue = now.kind === 'catch' ? now.items.map((_, item) => ({ item, at: at += CATCH_BEATS[item % 4] })) : []
}

/** Nach drei Fehlern kostet es nichts mehr. */
function slip(s: State, note: Line) {
  if (s.misses++ < 3) s.stumbles++
  s.note = note
  s.noteFrames = 80
  s.events.push('wrong')
}

function act(s: State, held: boolean, pressed: boolean) {
  const deed = deedOf(s)
  if (s.noteFrames > 0) {
    // Solange ein Hinweis steht, steht alles still.
    s.noteFrames--
    s.modeFrame--
    return
  }
  if (s.busy > 0) s.busy--
  if (s.progress === 1) {
    if (!s.busy) endDeed(s, deed)
    return
  }
  let { progress } = s
  if (deed.kind === 'catch') {
    const near = s.queue.findIndex(({ at }) => Math.abs(at - s.modeFrame) <= CATCH_WINDOW)
    if (pressed && !s.busy) {
      s.busy = near < 0 ? CATCH_BUSY : 8
      if (near >= 0) {
        const [{ item }] = s.queue.splice(near, 1)
        if (skips(deed, item)) slip(s, deed.miss)
        else s.events.push('spark')
      }
    }
    const late = s.queue.findIndex(({ item, at }) => s.modeFrame - at > (skips(deed, item) ? 40 : CATCH_WINDOW))
    if (late >= 0) {
      const [{ item }] = s.queue.splice(late, 1)
      if (!skips(deed, item)) {
        slip(s, deed.miss)
        // Verpasstes kommt noch einmal, nach drei Fehlern nicht mehr, damit niemand stecken bleibt.
        if (s.misses < 3) s.queue.push({ item, at: Math.max(s.modeFrame, s.queue.at(-1)?.at ?? 0) + 90 })
      }
    }
    progress = 1 - s.queue.length / deed.items.length
  } else if (deed.kind === 'hold') {
    s.drift = Math.max(-0.018, Math.min(0.018, s.drift + (held ? 0.0012 : -0.0012)))
    s.level += s.drift
    if (s.level <= 0 || s.level >= 1) {
      s.level = Math.max(0, Math.min(1, s.level))
      s.drift = 0
    }
    if (s.misses >= 3 || Math.abs(s.level - holdTarget(s)) <= holdRoom(s)) {
      s.away = 0
      progress += 1 / 240
    } else if (++s.away > 100) {
      s.away = 0
      slip(s, deed.miss)
    }
  } else if (deed.kind === 'guard') {
    const { state, left } = watch(s)
    if (state === 'awake') {
      if (!held) {
        slip(s, deed.miss)
        // Wer erwischt wird, muss dieselbe Gefahr nicht noch einmal abwarten.
        s.modeFrame += left
      }
    } else if (pressed && !s.busy) {
      s.busy = 12
      progress += 1 / WORK
      s.events.push('paint')
    }
  } else {
    // Nach zehn Sekunden rutscht nichts mehr zurück.
    if (s.modeFrame < 600) progress = Math.max(0, progress - 0.0022)
    if (pressed) {
      s.busy = 5
      progress += 0.07
      s.events.push('paint')
    }
  }
  s.progress = progress > 0.999 ? 1 : progress
  if (s.progress < 1) return
  // Zeit zum Lesen und Freuen
  s.busy = 90
  s.events.push('right')
}

function endDeed(s: State, { done }: Deed) {
  s.note = done
  s.noteFrames = NOTE_FRAMES
  const { questions, sections } = s.chapter
  if (!questions[s.question].parts || sections[s.question].end !== s.dist) return resume(s)
  setMode(s, 'parting')
  s.events.push('part')
}

/** Mitte und halbe Höhe des goldenen Bereichs. Nach jedem Fehler wird er größer. */
export const holdTarget = (s: State) => 0.55 + 0.25 * Math.sin(s.modeFrame * 0.022)
export const holdRoom = (s: State) => 0.15 + s.misses * 0.05

export function answer(s: State, choice: number) {
  // Wer noch mitten im Tippen ist, soll nicht aus Versehen antworten.
  if (s.modeFrame < 30) return
  if (s.mode === 'rescue') return rescue(s, choice)
  if (s.mode !== 'quiz') return
  const { right, yes, parts } = s.chapter.questions[s.question]
  if (choice !== right) {
    s.wrong = true
    s.events.push('wrong')
    return
  }
  if (!s.wrong) s.solved++
  s.wrong = false
  s.hearts = HEARTS
  s.note = yes
  s.events.push('right')
  const deed = s.chapter.deeds?.findIndex(({ at }) => at === s.dist) ?? -1
  if (deed >= 0) {
    beginDeed(s, deed)
    s.noteFrames = NOTE_FRAMES
  } else if (parts) {
    setMode(s, 'parting')
    s.events.push('part')
  } else {
    s.noteFrames = NOTE_FRAMES
    setMode(s, 'run')
  }
}

export function score(s: State) {
  if (s.chapter.walk) return 0
  const finds = s.found.filter(Boolean).length * 100
  const action = s.taps === ACTION_TAPS ? 100 : 0
  const steady = s.mode === 'end' ? Math.max(0, 100 - s.stumbles * 20) : 0
  const got = s.sparks.filter(k => k.got).length
  const enough = s.chapter.ration?.enough ?? s.sparks.length
  const sparks = Math.max(0, Math.floor((100 * Math.min(got, enough)) / enough) - 20 * Math.max(0, got - enough))
  return finds + action + s.solved * 100 + (s.sparks.length && !s.chapter.loop ? sparks : steady)
}

export const gathered = (s: State) => s.gathered + s.sparks.filter(k => k.got).length

/** Tempo der Welt: langsamer nach einem Stolperer und solange ein Hinweis steht. */
export const velocity = (s: State) => s.speed * (s.hurt > 45 || s.noteFrames > 0 ? 0.6 : 1)

/** Der obere Weg einer Gabelung: schon mit einem kurzen Tippen zu erreichen und hoch genug, um darunter durchzulaufen. */
export const FORK_W = 460
export const FORK_Y = 90

/** Alle Ebenen, an ihrer Stelle auf dem Bildschirm. */
export const platforms = (s: State): Platform[] => {
  const forks = (s.chapter.forks ?? []).map(({ at }) => ({ at, w: FORK_W, y: FORK_Y }))
  return [...(s.chapter.platforms ?? []), ...forks].map(({ at, w, y }): Platform => ({ x: HERO_X + at - s.dist, w, y })).concat(s.steps)
}

/** Höhe der Figur auf der obersten Ebene zwischen `from` und `to`, sonst unendlich. */
function landing(s: State, from: number, to: number) {
  const tops = platforms(s).filter(p => p.x < s.x + 30 && p.x + p.w > s.x + 10).map(p => p.y - HERO_H)
  return Math.min(...tops.filter(y => y >= from && y <= to))
}

function moveHero(s: State, input: Input) {
  if (!s.jumping && s.jumpBuffer > 0) {
    s.jumping = true
    s.jumpBuffer = 0
    s.base = s.y
    s.vy = JUMP - s.speed / 10
    s.events.push('jump')
  }
  // Hinter der Kante einer Ebene geht es abwärts.
  if (!s.jumping && s.y < BASE_Y && landing(s, s.y, s.y) === Infinity) s.jumping = true
  if (!s.jumping) return

  const before = s.y
  s.y += s.vy
  s.vy += GRAVITY
  const rise = s.base - s.y
  if (s.vy < DROP && (rise > RISE_MAX || (rise > RISE_MIN && !input.jump))) s.vy = DROP
  const floor = s.y > before ? Math.min(landing(s, before, s.y), BASE_Y) : BASE_Y
  if (s.y >= floor) {
    s.y = s.base = floor
    s.vy = 0
    s.jumping = false
  }
}

/** Am Ende des Rundwegs: genug gesammelt oder noch eine Runde. */
function goRound(s: State) {
  const { from, to, need, laps, again, grace } = s.chapter.loop!
  if (gathered(s) >= need) return
  s.noteFrames = NOTE_FRAMES
  s.laps++
  s.gathered = s.laps < laps ? gathered(s) : need
  for (const spark of s.sparks) spark.got = false
  if (s.laps === laps) {
    s.note = grace
    return
  }
  s.note = again(s.gathered)
  s.dist -= to - from
  secure(s)
  for (const step of s.trail) step.dist -= to - from
}

/** Eine Lücke fasst so viele Steine von dieser Breite. */
export const GAP_STONES = 5
export const STONE = 60
/** So viele legen die Helfer notfalls allein, damit man den Rest überspringen kann. */
const HELPED = 2
const GAP_AHEAD = 450

function fillGaps(s: State, passed: (d: number) => boolean) {
  const gap = s.chapter.gaps!.findIndex(at => passed(at - GAP_AHEAD))
  if (gap >= 0) {
    const from = s.chapter.gaps![gap] + s.laid[gap] * STONE
    secure(s, s.chapter.gaps![gap] - GAP_AHEAD - 20)
    if (s.laid[gap] < GAP_STONES) s.pits.push({ x: HERO_X + from - s.dist, w: (GAP_STONES - s.laid[gap]) * STONE, gap })
  }
  if (s.laying > 0) return void s.laying--
  const pit = s.pits.find(p => p.gap !== undefined)
  // Die Steine fallen erst, wenn man die Lücke sieht.
  if (!pit || pit.x > 440 || (!s.stones && s.laid[pit.gap!] >= HELPED)) return
  if (s.stones) s.stones--
  s.laid[pit.gap!]++
  s.laying = 6
  s.events.push('paint')
  pit.x += STONE
  pit.w -= STONE
  s.pits = s.pits.filter(p => p.w > 0)
}

function paceAt(pace: { at: number; speed: number }[], dist: number) {
  const next = pace.findIndex(p => p.at > dist)
  if (next < 0) return pace.at(-1)!.speed
  const [a, b] = [pace[next - 1], pace[next]]
  return a.speed + ((b.speed - a.speed) * (dist - a.at)) / (b.at - a.at)
}

/** Langsam holt man auf, im Stolpern zieht der andere davon. Am Ziel ist Johannes immer der Erste (Joh 20,4). */
function race(s: State, until: number) {
  const change = until - s.dist < 1500 ? Math.max(-3, Math.min(0, -100 - s.rival)) : s.hurt ? 1.4 : -0.12
  s.rival = Math.max(-115, Math.min(320, s.rival + change))
}

function moveWorld(s: State) {
  const { sections, chase } = s.chapter
  const before = s.dist
  const passed = (d: number) => before < d && s.dist >= d
  const v = velocity(s)
  s.dist += v
  s.speed = s.chapter.pace ? paceAt(s.chapter.pace, s.dist) : Math.min(MAX_SPEED, s.speed + ACCELERATION)
  if (s.hurt > 0) s.hurt--
  if (s.noteFrames > 0) s.noteFrames--

  s.trail.push({ dist: s.dist, y: s.y })
  if (s.trail.length > 60) s.trail.shift()

  for (const o of s.obstacles) {
    // Wird alles langsamer, rollt auch das Hindernis langsamer, damit die Abstände bleiben.
    o.x -= v * (1 + (o.roll ?? 0) / s.speed) + gust(s)
    if (o.hop !== undefined) o.y = hopY(s, o)
  }
  for (const p of [...s.pits, ...s.steps]) p.x -= v
  s.obstacles = s.obstacles.filter(o => o.x + o.w > 0)
  s.pits = s.pits.filter(p => p.x + p.w > 0)
  s.steps = s.steps.filter(p => p.x + p.w > 0)
  const trick = s.chapter.tricks.findIndex(({ at }) => passed(at))
  if (trick >= 0) {
    secure(s, s.dist, trick)
    startTrick(s, trick)
    s.events.push('checkpoint')
  } else if (s.trick >= 0 && s.dist > s.trickEnd) {
    s.trick = -1
    s.events.push('right')
  }
  if (s.chapter.race && s.dist < s.chapter.race.until) race(s, s.chapter.race.until)
  if (s.chapter.gaps) fillGaps(s, passed)
  // Den falschen Weg versperren Dornen oder Krüge, zu viele für einen Sprung.
  const fork = s.chapter.forks?.find(({ at }) => passed(at - 460))
  if (fork) for (let i = 0; i < 9; i++) {
    const kind = fork.kind ?? 'thorns'
    const [w, h] = SIZE[kind]
    s.obstacles.push({ kind, x: HERO_X + fork.at + 100 + i * 38 - s.dist, y: (fork.up ? GROUND : FORK_Y) - h, w, h, gap: 300, dim: true })
  }
  spawn(s)
  // Sobald der Weg einmal frei ist, liegt dort ein Kontrollpunkt.
  if (s.trick < 0 && !s.obstacles.length && !s.pits.length && s.dist > s.checkpoint.dist + 1500) secure(s)
  collect(s)
  if (s.detour?.verse) return spell(s)
  const { extra } = s.chapter
  if (extra && !s.extra && s.dist < finish(s) && (extra.at.length > 1 ? extra.at.some(at => reached(s, at, [FIND_Y])) : passed(extra.at[0]))) return enterExtra(s)
  if (s.chapter.serve && passed(s.chapter.serve.from)) return stop(s, s.chapter.serve.from, 'serve')
  if (s.chapter.sneak && passed(s.chapter.sneak.from)) return stop(s, s.chapter.sneak.from, 'sneak')
  if (s.chapter.still && passed(s.chapter.still.at)) return stop(s, s.chapter.still.at, 'still')
  if (s.chapter.sling && passed(s.chapter.sling.at)) return stop(s, s.chapter.sling.at, 'sling')
  if (s.chapter.loop && passed(s.chapter.loop.to)) goRound(s)

  if (chase) {
    if (chase.from.some(passed)) {
      s.chased = true
      s.lead = 60
      s.events.push('chase')
    }
    if (passed(chase.until)) s.events.push('stuck')
    // Bis dahin ist der Verfolger aus dem Bild.
    if (passed(chase.until + 1800)) s.chased = false
    s.lead = Math.min(100, s.lead + (s.dist > chase.until ? 0.3 : 0.05))
  }

  const hit = !s.hurt && s.obstacles.some(o => hits(s, o) || (s.detour?.partner && hits({ x: s.x - PARTNER_BEHIND, y: partnerY(s) }, o)))
  if ((s.trick >= 0 && hit) || (!s.jumping && s.pits.some(p => overPit(s, p)))) {
    stumble(s)
    return setMode(s, 'retry')
  }
  if (hit) {
    s.hurt = 75
    stumble(s)
    if (chase && s.chased && s.dist < chase.until) s.lead -= STUMBLE_COST
    if (s.lead <= 0) {
      s.lead = 0
      s.events.push('caught')
      return setMode(s, 'caught')
    }
    if (!s.hearts) return setMode(s, 'retry')
  }

  const section = sections.findIndex(({ end }) => passed(end))
  if (section < 0) {
    const deed = s.chapter.deeds?.findIndex(({ at }) => passed(at)) ?? -1
    if (deed >= 0) beginDeed(s, deed)
    return
  }
  const { end } = sections[section]
  if (section < s.chapter.questions.length) return ask(s, section, end)
  stop(s, end, 'end')
  s.events.push('end')
}

function ask(s: State, question: number, dist: number) {
  s.question = question
  stop(s, dist, 'quiz')
  secure(s)
  s.events.push('checkpoint')
}

/** Bei zwei Wegen liegt ein Fundstück auf beiden. */
export const findHeights = ({ y = FIND_Y, alsoY }: Chapter['finds'][number]) => alsoY === undefined ? [y] : [y, alsoY]

const reached = (s: State, at: number, heights: number[]) => {
  const x = HERO_X + at - s.dist
  return x <= s.x + 38 && x + FIND_SIZE >= s.x && heights.some(y => s.y <= y + FIND_SIZE && s.y + HERO_H >= y)
}

function collect(s: State) {
  for (const spark of s.sparks) {
    const x = HERO_X + spark.at - s.dist
    if (spark.got || x > s.x + 38 || x + 8 < s.x || s.y > spark.y + 8 || s.y + HERO_H < spark.y) continue
    spark.got = true
    s.lit = s.frame
    s.stones++
    const { ration } = s.chapter
    const spare = ration ? s.sparks.filter(k => k.got).length - ration.enough : -1
    s.events.push(spare > 0 ? 'wrong' : 'spark')
    if (spare < 0) continue
    s.note = spare ? ration!.tooMuch : ration!.full
    s.noteFrames = NOTE_FRAMES
  }
  s.chapter.finds.forEach((find, i) => {
    if (s.found[i] || !reached(s, find.at, findHeights(find))) return
    s.found[i] = true
    s.note = find
    s.noteFrames = NOTE_FRAMES
    s.events.push('find')
  })
}

function stop(s: State, dist: number, mode: 'quiz' | 'end' | 'sling' | 'still' | 'sneak' | 'serve' | 'deed' | 'extra') {
  s.dist = dist
  s.noteFrames = 0
  s.chased = false
  s.lead = 100
  s.hurt = 0
  s.y = s.base = BASE_Y
  s.vy = 0
  s.jumping = false
  setMode(s, mode)
}

/** Ob an dieser Stelle ein Hindernis stehen darf. */
function isFree(s: State, arrival: number) {
  const { sections, finds, tricks } = s.chapter
  const section = sections.findIndex(({ end }) => s.dist < end)
  if (section < 0) return false
  // Ruhe nach einem Kontrollpunkt und vor dem nächsten Abschnitt.
  const start = Math.max(s.checkpoint.dist, sections[section - 1]?.end ?? 0)
  if (arrival < start + 800 || arrival > sections[section].end - 420) return false
  // Platz zum Landen, Springen und wieder Landen rund um ein Fundstück.
  if (finds.some(f => arrival > f.at - 400 && arrival < f.at + 400)) return false
  // Unter einer hohen Straße geht es weiter, erst hinter ihrem letzten Stück braucht man Platz zum Landen.
  if (s.chapter.platforms?.some((p, i, all) => {
    const from = !p.over ? p.at - 400 : all[i + 1]?.over ? Infinity : p.at + p.w - 50
    return arrival > from && arrival < p.at + p.w + 500
  })) return false
  if (s.chapter.serve && arrival > s.chapter.serve.from - 400 && arrival < s.chapter.serve.to + 400) return false
  if (s.chapter.deeds?.some(({ at }) => arrival > at - 400 && arrival < at + 500)) return false
  // Das letzte Stück ist nur noch Gehen.
  if (s.chapter.pace && arrival > s.chapter.pace.at(-1)!.at - 700) return false
  const halt = (s.chapter.sling ?? s.chapter.still)?.at ?? s.chapter.leftUntil
  const { sneak } = s.chapter
  if (sneak && arrival > sneak.from - 700 && arrival < sneak.to + 500) return false
  if (s.chapter.gaps?.some(at => arrival > at - 500 && arrival < at + 700)) return false
  if (s.chapter.forks?.some(({ at }) => arrival > at - 500 && arrival < at + FORK_W + 500)) return false
  if (s.chapter.extra?.at.some(at => arrival > at - 400 && arrival < at + 500)) return false
  if (halt && arrival > halt - 400 && arrival < halt + 500) return false
  if (s.sparks.some(k => arrival > k.at - 400 && arrival < k.at + 400)) return false

  return !tricks.some(t => arrival > t.at - 300 && s.dist < t.at)
}

/** Bilder zwischen zwei Hindernissen einer Gruppe: Landen und gleich wieder springen. */
const BEAT = 42

/** Setzt eine Gruppe von Hindernissen. Je weiter im Abschnitt und im Spiel, desto länger und lebendiger wird sie. */
function spawn(s: State) {
  const { obstacles, sections, number } = s.chapter
  if (!obstacles || s.trick >= 0) return
  const last = s.obstacles.at(-1)
  if (last && last.x + last.w + last.gap > W) return
  const arrival = s.dist + W - HERO_X // hier trifft das Hindernis auf Mose
  if (!isFree(s, arrival)) return
  const section = sections.findIndex(({ end }) => s.dist < end)
  // Mit Begleiter oder im Wind ist schon ein einzelnes Hindernis schwer genug.
  const single = !!(s.detour?.partner || s.detour?.wind)
  const count = single ? 1 : 1 + Math.floor(random(s) * (1.6 + section * 0.5 + number / 25))
  for (let i = 0, t = 0; i < count && (!i || isFree(s, arrival + t * s.speed)); i++, t += BEAT + random(s) * 10) place(s, obstacles[section], t, single)
}

/** `t`: So viele Bilder nach einem Hindernis am rechten Bildrand trifft es auf die Figur. */
function place(s: State, all: Kind[], t: number, single: boolean) {
  // Hängendes, Fliegendes und Bewegtes kommt erst nach der Eingewöhnung.
  const settled = s.dist > 2500
  const kinds = all.filter(k => (k !== 'bird' && k !== 'raven' && !HANGING.includes(k)) || settled)
  const pick = (from: Kind[]) => from[Math.floor(random(s) * from.length)]
  const roundsLeft = s.chapter.rounds?.filter(at => at > s.dist).length ?? 0
  const add = (kind: Kind, more: { hang?: number; roll?: number; hop?: number } = {}) => {
    const [w, height] = SIZE[kind]
    const h = more.hang ?? height
    const flying = kind === 'bird' || kind === 'raven' || kind === 'fish'
    // Hohe Flieger ziehen über den Kopf hinweg, über tiefe muss man springen.
    const y = HANGING.includes(kind) ? 0 : !flying ? GROUND - h : random(s) < 0.5 ? 82 - h : 130 - h
    const gap = Math.max(BEAT * s.speed, w * s.speed + 120 * 0.6) * (1 + random(s) * 0.5) * (1 + roundsLeft * 0.25)
    const { roll, hop } = more
    s.obstacles.push({ kind, x: W + t * s.speed + (roll ?? 0) * (t + (W - front(s)) / s.speed), y, w, h, gap, roll, hop })
  }
  const kind = pick(kinds)
  const moves = settled && !single && random(s) < 0.6
  const low = kinds.filter(k => SIZE[k][0] <= 32 && SIZE[k][1] <= 34 && !HANGING.includes(k) && k !== 'bird' && k !== 'fish' && k !== 'raven')
  if (moves && HANGING.includes(kind) && low.length) {
    // Ein Tor: nur mit einem kurzen Tippen zu schaffen.
    add(kind, { hang: 30 })
    add(pick(low))
  } else if (moves && HOPPING.includes(kind)) add(kind, { hop: random(s) < 0.5 ? 0 : 1 })
  else if (moves && ROLLING.includes(kind)) add(kind, { roll: 1 + random(s) * 3 })
  else add(kind)
}

/** Vorderkante der Figur. */
const front = (s: State) => s.x + 31

function startTrick(s: State, index: number) {
  s.trick = index
  let last = 0
  for (const part of s.chapter.tricks[index].parts) {
    if ('pit' in part) {
      s.pits.push({ x: front(s) + part.t * s.speed, w: part.pit * s.speed })
      last = part.t + part.pit
      continue
    }
    if ('step' in part) {
      s.steps.push({ x: front(s) + part.t * s.speed, w: part.step * s.speed, y: part.y })
      continue
    }
    const { kind, hang, roll = 0, hop } = part
    const [w, height] = SIZE[kind]
    const h = hang ?? height
    s.obstacles.push({ kind, x: front(s) + part.t * (s.speed + roll), y: HANGING.includes(kind) ? 0 : GROUND - h, w, h, gap: 0, roll, hop })
    last = part.t
  }
  s.trickEnd = s.dist + (last + 30) * s.speed
}

/** Die Flugbahn hängt nur am Abstand zur Figur und ist darum bei jedem Versuch gleich. */
function hopY(s: State, o: Obstacle) {
  const frames = (o.x - front(s)) / s.speed
  return GROUND - 18 - 96 * Math.abs(Math.sin(frames * 0.055 + (o.hop! * Math.PI) / 2))
}

const overPit = (s: State, p: { x: number; w: number }) => s.y >= BASE_Y && s.x + 17 > p.x && s.x + 25 < p.x + p.w

function hits(s: { x: number; y: number }, o: Obstacle) {
  const hero = { x: s.x + 9, y: s.y + 4, w: 22, h: HERO_H - 6 }
  return hero.x < o.x + o.w - 4 && hero.x + hero.w > o.x + 4 && hero.y < o.y + o.h - 2 && hero.y + hero.h > o.y + 4
}

/** Höhe einer Person, die `behind` Pixel hinter der Hauptfigur läuft. */
export function follower(s: State, behind: number) {
  if (s.mode !== 'run' && s.mode !== 'caught' && s.mode !== 'retry') return BASE_Y
  return s.trail.findLast(t => t.dist <= s.dist - behind)?.y ?? BASE_Y
}
