import { createAudio } from './audio.ts'
import type { Chapter } from './chapter.ts'
import { abraham } from './chapters/abraham.ts'
import { babel } from './chapters/babel.ts'
import { creation } from './chapters/creation.ts'
import { exodus } from './chapters/exodus.ts'
import { ministry } from './chapters/ministry.ts'
import { newCreation } from './chapters/newCreation.ts'
import { paul } from './chapters/paul.ts'
import { pentecost } from './chapters/pentecost.ts'
import { easter } from './chapters/easter.ts'
import { cross } from './chapters/cross.ts'
import { jerusalem } from './chapters/jerusalem.ts'
import { nativity } from './chapters/nativity.ts'
import { nehemiah } from './chapters/nehemiah.ts'
import { daniel } from './chapters/daniel.ts'
import { jonah } from './chapters/jonah.ts'
import { elijah } from './chapters/elijah.ts'
import { solomon } from './chapters/solomon.ts'
import { david } from './chapters/david.ts'
import { ruth } from './chapters/ruth.ts'
import { jericho } from './chapters/jericho.ts'
import { sinai } from './chapters/sinai.ts'
import { joseph } from './chapters/joseph.ts'
import { jacob } from './chapters/jacob.ts'
import { fall } from './chapters/fall.ts'
import { gideon } from './chapters/gideon.ts'
import { esther } from './chapters/esther.ts'
import { job } from './chapters/job.ts'
import { lostSon } from './chapters/lostSon.ts'
import { noah } from './chapters/noah.ts'
import { ACTION_TAPS, HEARTS, MAX_SCORE, W, answer, current, deedOf, newGame, rescueQuestion, score, step, stillStage, watch, type State } from './game.ts'
import { createRenderer } from './render.ts'
import { NEEDED, isOpen, load, passed, store } from './save.ts'
import { loadSprites, type Name } from './sprites.ts'

const CHAPTERS = [creation, fall, noah, babel, abraham, jacob, joseph, job, exodus, sinai, jericho, gideon, ruth, david, solomon, elijah, jonah, daniel, esther, nehemiah, nativity, ministry, lostSon, jerusalem, cross, easter, pentecost, paul, newCreation]

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const heading = $('heading')
const canvas = $<HTMLCanvasElement>('game')
const story = $('story')
const source = $('source')
const track = $('track')
const points = $('points')
const hearts = $('hearts')
const cards = $('cards')
const choices = $('choices')
const answers = [...choices.querySelectorAll('button')]
const pauseButton = $<HTMLButtonElement>('pause')
const soundButton = $<HTMLButtonElement>('sound')

const menu = $('menu')
const sprites = loadSprites()
const { draw, drawHome, resize } = createRenderer(canvas, sprites, matchMedia('(prefers-reduced-motion: reduce)').matches)
const audio = createAudio()

let icons: HTMLImageElement[] = []
let state: State
let home = true
let levels = false
let homeFrame = 0
let paused = false
const save = load()
/** Rekord vor dem laufenden Level und ob dessen Ergebnis schon gespeichert ist. */
let record: number | undefined
let saved = false
let held = false
/** Ein kurzes Tippen kann zwischen zwei Bildern liegen und gilt darum für mindestens einen Schritt. */
let tapped = false

function image(name: Name, alt = '') {
  const element = new Image()
  element.src = sprites[name].toDataURL()
  element.alt = alt
  return element
}

function mark(className: string, share: number) {
  const element = document.createElement('i')
  element.className = className
  element.style.left = `${share * 100}%`
  return element
}
const foe = mark('foe', 0)
hearts.append(...Array.from({ length: HEARTS }, () => image('heart')))

/** Die Bühne füllt den Bildschirm. Nur auf sehr flachen Fenstern bleibt links und rechts Rand. */
function fit() {
  const width = Math.min(innerWidth, (innerHeight * W) / 230)
  const stage = $('stage')
  stage.style.width = `${width}px`
  stage.style.height = `${innerHeight}px`
  stage.style.setProperty('--ground', `${resize(width, innerHeight)}%`)
}

/** Lädt ein Kapitel: Fundstücke an ihrer Stelle auf der Leiste und mit Namen vor dem Start. */
function play(chapter: Chapter, again = false) {
  audio.unlock()
  audio.reset()
  state = newGame(chapter, Math.floor(Math.random() * 2 ** 31))
  if (again) {
    // Den Einstieg kennt man beim zweiten Lauf schon.
    state.taps = ACTION_TAPS
    state.mode = 'run'
  }
  record = save.best[chapter.number]
  saved = false
  home = levels = false
  setPaused(false)
  canvas.ariaLabel = `Spielfeld: ${chapter.scene}`
  cards.replaceChildren(...chapter.finds.map(find => {
    const item = document.createElement('li')
    item.append(image(find.sprite), find.name)
    return item
  }))
  const length = chapter.sections.at(-1)!.end
  icons = chapter.finds.map(find => {
    const icon = image(find.sprite, find.name)
    icon.style.left = `${(find.at / length) * 100}%`
    return icon
  })
  track.replaceChildren(...chapter.sections.slice(0, -1).map(({ end }) => mark('mark', end / length)), foe, mark('me', 0), ...icons)
  // Die eigene Marke folgt der Leiste über CSS.
  track.querySelector<HTMLElement>('.me')!.style.left = ''
}

/** Das erste Level, dem noch Punkte fehlen. Sind alle geschafft, beginnt es wieder vorn. */
const nextChapter = () => CHAPTERS.find(chapter => !passed(chapter, save.best)) ?? CHAPTERS[0]

/** Gespeichert wird schon am Ziel, damit auch zählt, wer vor der Schatztruhe aufhört. */
function saveResult() {
  if (saved || state.mode !== 'end') return
  saved = true
  save.best[state.chapter.number] = Math.max(record ?? 0, score(state))
  store(save)
}

function goHome() {
  home = true
  levels = false
  homeFrame = 0
  setPaused(false)
  setText(heading, 'Bible Runner')
  canvas.ariaLabel = 'Bilder aus der Bibel'
}

const atResult = () => !home && state.mode === 'end' && state.page > state.chapter.treasure.length

let shownMenu = ''
/** Knöpfe im Bild: Start, Levelauswahl, Pause oder Ergebnis. */
function showMenu() {
  const kind = levels ? 'levels' : home ? 'home' : atResult() ? 'result' : paused ? 'pause' : ''
  if (kind === shownMenu) return
  shownMenu = kind
  const since = performance.now()
  const entries: [label: string, action: () => void, locked?: boolean][] = []
  if (kind === 'home') {
    const next = nextChapter()
    entries.push([next === CHAPTERS[0] ? 'Start' : `Weiter: ${next.title}`, () => play(next)], ['Level', () => { levels = true }])
  } else if (kind === 'levels') {
    CHAPTERS.forEach((chapter, i) => {
      const best = save.best[chapter.number]
      entries.push([`${i + 1}. ${chapter.title}${best === undefined ? '' : ` · ${chapter.walk ? '✓' : best}`}`, () => play(chapter), !isOpen(CHAPTERS, i, save.best)])
    })
    entries.push(['Zurück', goHome])
  } else if (kind) {
    const next = CHAPTERS[CHAPTERS.indexOf(state.chapter) + 1]
    if (kind === 'pause') entries.push(['Weiterlaufen', () => setPaused(false)])
    else if (next && passed(state.chapter, save.best)) entries.push([`Weiter: ${next.title}`, () => play(next)])
    if (kind === 'result') entries.push(['Noch einmal', () => play(state.chapter, true)])
    entries.push(['Startbildschirm', goHome])
  }
  menu.replaceChildren(...entries.map(([label, action, locked = false]) => {
    const button = document.createElement('button')
    button.textContent = label
    button.disabled = locked
    // Wer den Schatz schnell durchtippt, soll nicht aus Versehen einen Knopf im Ergebnis treffen.
    button.onclick = () => { if (kind !== 'result' || performance.now() - since > 500) action() }
    return button
  }))
}

function telling(s: State): [text: string, source: string] {
  const { intro, questions, treasure, finds, tricks, chase, goal } = s.chapter
  const join = (source: string, hint: string) => (source ? `${source} · ${hint}` : hint)
  switch (s.mode) {
    case 'extra': return telling(s.extra!)
    case 'title': {
      const { who, text, source, action } = intro[s.line]
      const hint = action ? `${action} (${s.taps}/${ACTION_TAPS})` : s.line === intro.length - 1 ? `Tippe zum ${s.chapter.walk ? 'Losgehen' : 'Loslaufen'}` : `Tippe für weiter (${s.line + 1}/${intro.length})`
      return [who ? `${who}: „${text}“` : text, join(source, hint)]
    }
    case 'quiz': return [s.wrong ? questions[s.question].no : questions[s.question].text, '']
    case 'sling': {
      const line = !s.thrown ? s.chapter.sling!.hint : s.thrown < 18 ? { text: 'Der Stein fliegt!', source: '' } : s.hit ? s.chapter.sling!.hit : s.chapter.sling!.miss
      return [line.text, line.source]
    }
    case 'still': {
      const { stages, hush } = s.chapter.still!
      const line = s.noteFrames > 0 ? hush : stages[stillStage(s)]
      return [line.text, line.source]
    }
    case 'sneak': {
      const { hint, warn, caught } = s.chapter.sneak!
      const line = s.noteFrames > 0 ? caught : watch(s).state === 'sleep' ? hint : warn
      return [line.text, line.source]
    }
    case 'serve': {
      const line = s.noteFrames > 0 ? s.chapter.serve!.missed : s.chapter.serve!.hint
      return [line.text, line.source]
    }
    case 'deed': {
      const deed = deedOf(s)
      const line = s.noteFrames > 0 ? s.note! : s.progress === 1 ? deed.done : deed.hint
      return [line.text, line.source]
    }
    case 'parting': return [s.note!.text, s.note!.source]
    case 'caught': return [chase!.caught, '']
    case 'rescue': {
      const { text, answers, right, source } = rescueQuestion(s)
      return s.wrong ? [`Leider falsch. Richtig ist: ${answers[right]}. Das Level beginnt von vorn.`, join(source, 'Tippe für weiter')] : [`Alle Herzen sind weg! Beantworte die Frage, dann läufst du hier weiter. ${text}`, '']
    }
    case 'retry': return [!s.hearts ? 'Das war das letzte Herz!' : `Fast! Gleich noch einmal. ${tricks[s.trick]?.hint ?? 'Spring über die Lücke!'}`, '']
    case 'end': {
      if (s.detour) return [goal.text, goal.source]
      if (s.page === 0) return [goal.text, s.modeFrame > 180 ? join(goal.source, s.chapter.walk ? 'Tippe für weiter' : 'Tippe, um die Truhe zu öffnen') : goal.source]
      const page = treasure[s.page - 1]
      if (page) return [page.text, join(page.source, `Tippe für weiter (${s.page}/${treasure.length})`)]
      if (s.chapter.walk) return [s.chapter.walk.text, s.chapter.walk.source]
      const found = s.found.filter(Boolean).length
      const verdict = CHAPTERS.at(-1) !== s.chapter && !passed(s.chapter, save.best) ? `Ab ${NEEDED} Punkten öffnet sich das nächste Level.` : score(s) === MAX_SCORE ? 'Perfekt, mehr geht nicht!' : found < finds.length ? 'Findest du beim nächsten Mal alles?' : 'Du hast alle Fundstücke!'
      const last = s.sparks.length && !s.chapter.loop ? `${s.chapter.sparkName ?? 'Funken'} ${s.sparks.filter(k => k.got).length}/${s.chapter.ration?.enough ?? s.sparks.length}` : `Gestolpert ${s.stumbles}-mal`
      const compared = record === undefined ? '' : score(s) > record ? ' Neuer Rekord!' : ` Dein Rekord: ${record}.`
      return [`${score(s)} von ${MAX_SCORE} Punkten.${compared} ${verdict}`, `Funde ${found}/${finds.length} · Fragen ${s.solved}/${questions.length} · ${last}${s.chapter.extra!.at.length > 1 ? ` · Geheimtür ${s.extra ? 1 : 0}/1` : ''}`]
    }
  }
  const verse = s.detour?.verse
  if (verse) {
    const words = verse.map(([right]) => right)
    return [s.sign && s.sign.at - s.dist < 600 || s.word ? `Welches Wort kommt jetzt? „${[...words.slice(0, s.word), '…'].join(' ')}“` : `Merke dir den Vers: „${words.join(' ')}“`, s.chapter.story[0].source]
  }
  if (s.trick >= 0) return [tricks[s.trick].hint, tricks[s.trick].source ?? '']
  const line = s.noteFrames > 0 && s.note ? s.note : s.chapter.story.findLast(({ at }) => s.dist >= at)!
  return [line.text, s.chapter.walk && !s.busy ? join(line.source, 'Halte gedrückt, um zu gehen') : line.source]
}

const SIGNS = '¥§Ð¿æØ¤Þµ¶'
let said = ''
let saidAt = 0
/** Nach der Sprachverwirrung ist jeder neue Text kurz fremd und wird von vorn an lesbar. Tipps bleiben klar. */
function garble(s: State, text: string) {
  const { garbleFrom } = s.chapter
  if (garbleFrom === undefined || s.dist < garbleFrom || s.trick >= 0 || (s.mode !== 'run' && s.mode !== 'parting')) return text
  if (text !== said) {
    said = text
    saidAt = s.frame
  }
  const clear = (s.frame - saidAt - 25) * 2
  return [...text].map((c, i) => i < clear || !/\p{L}/u.test(c) ? c : SIGNS[(i * 7 + (s.frame >> 4)) % SIGNS.length]).join('')
}

function setText(element: HTMLElement, text: string) {
  if (element.textContent !== text) element.textContent = text
}

function showStatus(s: State) {
  const { intro, questions } = s.chapter
  const run = current(s)
  const { detour } = run
  const done = (detour?.verse ? run.word / detour.verse.length : run.dist / run.chapter.sections.at(-1)!.end) * 100
  track.classList.toggle('extra', !!detour)
  track.style.setProperty('--done', `${done}%`)
  track.ariaValueNow = String(Math.floor(done))
  // Der Verfolger rückt auf der Leiste an die eigene Marke heran.
  foe.hidden = !run.chased
  foe.style.left = `${done - run.lead * 0.15}%`
  // Wo man nicht scheitern kann, braucht es keine Herzen.
  hearts.hidden = !run.chapter.rescue
  hearts.ariaLabel = `${run.hearts} von ${HEARTS} Herzen`
  ;[...hearts.children].forEach((heart, i) => heart.classList.toggle('lost', i >= run.hearts))
  icons.forEach((icon, i) => icon.classList.toggle('found', s.found[i]))
  setText(points, s.chapter.walk ? '' : detour?.item ? `${run.sparks.filter(k => k.got).length}/${run.sparks.length}` : String(score(s)))
  cards.hidden = !(s.mode === 'title' && intro[s.line].finds)
  const question = s.mode === 'quiz' ? questions[s.question] : s.mode === 'rescue' && !s.wrong ? rescueQuestion(s) : null
  choices.hidden = !question || paused
  if (question) answers.forEach((button, i) => setText(button, `${i + 1}. ${question.answers[i]}`))
}

function setPaused(value: boolean) {
  paused = value
  held = tapped = false
  pauseButton.querySelector('img')!.src = sprites[paused ? 'iconPlay' : 'iconPause'].toDataURL()
  pauseButton.ariaLabel = paused ? 'Weiterlaufen' : 'Pause'
}

function choose(choice: number) {
  audio.unlock()
  answer(state, choice)
  audio.update(state)
  state.events = []
}

function press() {
  audio.unlock()
  if (paused) return setPaused(false)
  if (atResult()) return
  held = tapped = true
}

const JUMP_KEYS = ['Space', 'ArrowUp', 'KeyW']
addEventListener('keydown', e => {
  if (e.target instanceof HTMLButtonElement && (e.code === 'Space' || e.code === 'Enter')) return
  if (e.code === 'KeyP' && !e.repeat && !home) return setPaused(!paused)
  if (e.code === 'KeyM' && !e.repeat) return soundButton.click()
  if (!home && (state.mode === 'quiz' || state.mode === 'rescue') && !paused && (e.key === '1' || e.key === '2')) return choose(Number(e.key) - 1)
  if (!JUMP_KEYS.includes(e.code)) return
  e.preventDefault()
  if (e.repeat || levels) return
  if (home) play(nextChapter())
  else press()
})
addEventListener('keyup', e => {
  if (JUMP_KEYS.includes(e.code)) held = false
})

const touches = new Set<number>()
addEventListener('pointerdown', e => {
  if (home || (e.target as Element).closest('button')) return
  touches.add(e.pointerId)
  press()
})
for (const type of ['pointerup', 'pointercancel'] as const) {
  addEventListener(type, e => {
    if (touches.delete(e.pointerId) && !touches.size) held = false
  })
}

// Langes Drücken gehört zum Spiel und soll kein Menü öffnen.
addEventListener('contextmenu', e => e.preventDefault())

answers.forEach((button, i) => { button.onclick = () => { choose(i); button.blur() } })
pauseButton.onclick = () => { setPaused(!paused); pauseButton.blur() }
function setMuted(value: boolean) {
  save.muted = value
  audio.setMuted(value)
  soundButton.querySelector('img')!.src = sprites[value ? 'iconMute' : 'iconSound'].toDataURL()
  soundButton.ariaPressed = String(!value)
}
soundButton.onclick = () => {
  setMuted(!save.muted)
  store(save)
  soundButton.blur()
}
const pauseRun = () => { if (!home && (state.mode === 'run' || state.mode === 'extra')) setPaused(true) }
addEventListener('blur', pauseRun)
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseRun() })

setMuted(save.muted)
setPaused(false)
fit()
addEventListener('resize', fit)
let last = performance.now()
let rest = 0
function loop(now: number) {
  rest = Math.min(rest + now - last, 100)
  last = now
  while (rest >= 1000 / 60) {
    rest -= 1000 / 60
    if (home) homeFrame++
    if (home || paused) continue
    step(state, { jump: held || tapped })
    tapped = false
    saveResult()
    audio.update(state.mode === 'extra' ? { ...state.extra!, events: state.events } : state)
  }
  if (!home) {
    draw(state)
    showStatus(state)
  }
  showMenu()
  const panel = home || !cards.hidden || !choices.hidden || menu.childElementCount > 0
  document.body.classList.toggle('home', home)
  document.body.classList.toggle('levels', levels)
  document.body.classList.toggle('panel', panel)
  const extra = !home && state.mode === 'extra' && state.modeFrame < 170 ? state.extra : null
  heading.hidden = !home && (panel || (state.mode !== 'title' && !extra))
  if (!home) setText(heading, extra ? extra.chapter.title : `Level ${CHAPTERS.indexOf(state.chapter) + 1}: ${state.chapter.title}`)
  if (home) drawHome(homeFrame)
  const [text, verse] = home ? [levels ? `Welches Level? Ab ${NEEDED} Punkten öffnet sich das nächste.` : '', ''] : paused ? ['Pause', state.chapter.walk ? 'Gehen: gedrückt halten oder Leertaste' : 'Springen: tippen oder Leertaste'] : telling(state)
  const shown = home || paused ? text : garble(state, text)
  // Vorgelesen wird nur der lesbare Text.
  story.ariaLive = shown === text ? 'polite' : 'off'
  setText(story, shown)
  setText(source, verse)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
