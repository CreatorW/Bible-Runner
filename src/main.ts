import { createAudio } from './audio.ts'
import type { Chapter } from './chapter.ts'
import { creation } from './chapters/creation.ts'
import { exodus } from './chapters/exodus.ts'
import { fall } from './chapters/fall.ts'
import { ACTION_TAPS, H, MAX_SCORE, W, answer, newGame, score, step, type State } from './game.ts'
import { createRenderer } from './render.ts'
import { loadSprites } from './sprites.ts'

const CHAPTERS = [creation, fall, exodus]

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const heading = $('heading')
const canvas = $<HTMLCanvasElement>('game')
const story = $('story')
const source = $('source')
const progress = $('progress')
const parts = progress.querySelectorAll('i')
const lead = $('lead')
const points = $('points')
const cards = $('cards')
const choices = $('choices')
const answers = [...choices.querySelectorAll('button')]
const pauseButton = $<HTMLButtonElement>('pause')
const soundButton = $<HTMLButtonElement>('sound')

const menu = $('menu')
const sprites = loadSprites()
const { draw, drawHome } = createRenderer(canvas, sprites, matchMedia('(prefers-reduced-motion: reduce)').matches)
const audio = createAudio()

let icons: HTMLImageElement[] = []
let state: State
let home = true
let homeFrame = 0
let paused = false
let muted = false
const input = { jump: false, duck: false }
/** Ein kurzes Tippen kann zwischen zwei Bildern liegen und gilt darum für mindestens einen Schritt. */
const tapped = { jump: false, duck: false }

/** Lädt ein Kapitel: kleine Bilder oben für unterwegs, große mit Namen vor dem Start. */
function play(chapter: Chapter, again = false) {
  audio.unlock()
  audio.reset()
  state = newGame(chapter, Math.floor(Math.random() * 2 ** 31))
  if (again) {
    // Den Einstieg kennt man beim zweiten Lauf schon.
    state.taps = ACTION_TAPS
    state.mode = 'run'
  }
  home = false
  setPaused(false)
  setText(heading, `${chapter.number}. ${chapter.title}`)
  canvas.ariaLabel = `Spielfeld: ${chapter.scene}`
  chapter.sections.forEach(({ name }, i) => { parts[i].previousSibling!.textContent = name })
  const cardList = chapter.finds.map(find => {
    const card = new Image(48, 48)
    card.src = sprites[find.sprite].toDataURL()
    card.alt = ''
    const item = document.createElement('li')
    item.append(card, find.name)
    return item
  })
  cards.replaceChildren(...cardList)
  icons = chapter.finds.map(find => {
    const icon = new Image(24, 24)
    icon.src = sprites[find.sprite].toDataURL()
    icon.alt = find.name
    return icon
  })
  $('finds').replaceChildren(...icons)
}

function goHome() {
  home = true
  homeFrame = 0
  setPaused(false)
  setText(heading, 'Bible Runner')
  canvas.ariaLabel = 'Bilder aus der Bibel'
}

const atResult = () => !home && state.mode === 'end' && state.page > state.chapter.treasure.length

let shownMenu = ''
/** Knöpfe unter dem Bild: Start, Pause oder Ergebnis. */
function showMenu() {
  const kind = home ? 'home' : atResult() ? 'result' : paused ? 'pause' : ''
  if (kind === shownMenu) return
  shownMenu = kind
  const entries: [label: string, action: () => void][] = []
  if (kind === 'home') {
    entries.push(['Start', () => play(CHAPTERS[0])])
    for (const chapter of CHAPTERS) entries.push([`Kapitel ${chapter.number}: ${chapter.title}`, () => play(chapter)])
  } else if (kind) {
    const next = CHAPTERS[CHAPTERS.indexOf(state.chapter) + 1]
    if (kind === 'pause') entries.push(['Weiterlaufen', () => setPaused(false)])
    else if (next) entries.push([`Weiter: ${next.title}`, () => play(next)])
    if (kind === 'result') entries.push(['Noch einmal', () => play(state.chapter, true)])
    entries.push(['Startbildschirm', goHome])
  }
  menu.replaceChildren(...entries.map(([label, action]) => {
    const button = document.createElement('button')
    button.textContent = label
    button.onclick = action
    return button
  }))
}

function telling(s: State): [text: string, source: string] {
  const { intro, questions, treasure, finds, chase, goal } = s.chapter
  const join = (source: string, hint: string) => (source ? `${source} · ${hint}` : hint)
  switch (s.mode) {
    case 'title': {
      const { who, text, source, action } = intro[s.line]
      const hint = action ? `${action} (${s.taps}/${ACTION_TAPS})` : s.line === intro.length - 1 ? 'Tippe zum Loslaufen' : `Tippe für weiter (${s.line + 1}/${intro.length})`
      return [who ? `${who}: „${text}“` : text, join(source, hint)]
    }
    case 'quiz': return [s.wrong ? questions[s.question].no : questions[s.question].text, '']
    case 'parting': return [s.note!.text, s.note!.source]
    case 'caught': return [chase!.caught, '']
    case 'end': {
      if (s.page === 0) return [goal.text, s.modeFrame > 180 ? join(goal.source, 'Tippe, um die Truhe zu öffnen') : goal.source]
      const page = treasure[s.page - 1]
      if (page) return [page.text, join(page.source, `Tippe für weiter (${s.page}/${treasure.length})`)]
      const found = s.found.filter(Boolean).length
      const verdict = score(s) === MAX_SCORE ? 'Perfekt, mehr geht nicht!' : found < finds.length ? 'Findest du beim nächsten Mal alles?' : 'Du hast alle Fundstücke!'
      const last = s.sparks.length ? `Funken ${s.sparks.filter(k => k.got).length}/${s.sparks.length}` : `Gestolpert ${s.stumbles}-mal`
      return [`${score(s)} von ${MAX_SCORE} Punkten. ${verdict}`, `Funde ${found}/${finds.length} · Fragen ${s.solved}/${questions.length} · ${last}`]
    }
  }
  const line = s.noteFrames > 0 && s.note ? s.note : s.chapter.story.findLast(({ at }) => s.dist >= at)!
  return [line.text, line.source]
}

function setText(element: HTMLElement, text: string) {
  if (element.textContent !== text) element.textContent = text
}

function showStatus(s: State) {
  const { sections, intro, questions } = s.chapter
  const marks = [0, ...sections.map(({ end }) => end)]
  parts.forEach((part, i) => {
    const done = Math.max(0, Math.min(1, (s.dist - marks[i]) / (marks[i + 1] - marks[i])))
    part.style.setProperty('--fill', `${done * 100}%`)
    part.parentElement!.classList.toggle('here', s.dist >= marks[i])
  })
  icons.forEach((icon, i) => icon.classList.toggle('found', s.found[i]))
  setText(points, `${score(s)} Punkte`)
  cards.hidden = !(s.mode === 'title' && intro[s.line].finds)
  choices.hidden = s.mode !== 'quiz' || paused
  if (s.mode === 'quiz') answers.forEach((button, i) => setText(button, `${i + 1}. ${questions[s.question].answers[i]}`))
  progress.ariaValueNow = String(Math.floor((s.dist / marks[3]) * 100))
  lead.style.visibility = s.chased ? 'visible' : 'hidden'
  lead.classList.toggle('low', s.lead <= 34)
  lead.querySelector('i')!.style.setProperty('--fill', `${s.lead}%`)
}

function setPaused(value: boolean) {
  paused = value
  input.jump = input.duck = tapped.jump = tapped.duck = false
  pauseButton.textContent = paused ? 'Weiter' : 'Pause'
}

function choose(choice: number) {
  audio.unlock()
  answer(state, choice)
  audio.update(state)
  state.events = []
}

function press(action: 'jump' | 'duck') {
  audio.unlock()
  if (paused) return setPaused(false)
  if (atResult()) return
  input[action] = tapped[action] = true
}

const KEYS: Record<string, 'jump' | 'duck'> = { Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', ArrowDown: 'duck', KeyS: 'duck' }
addEventListener('keydown', e => {
  if (e.target instanceof HTMLButtonElement && (e.code === 'Space' || e.code === 'Enter')) return
  if (e.code === 'KeyP' && !e.repeat && !home) return setPaused(!paused)
  if (e.code === 'KeyM' && !e.repeat) return soundButton.click()
  if (!home && state.mode === 'quiz' && !paused && (e.key === '1' || e.key === '2')) return choose(Number(e.key) - 1)
  const action = KEYS[e.code]
  if (!action) return
  e.preventDefault()
  if (e.repeat) return
  if (home) play(CHAPTERS[0])
  else press(action)
})
addEventListener('keyup', e => {
  const action = KEYS[e.code]
  if (action) input[action] = false
})

// Berühren: links ducken, rechts springen. Vor dem Lauf zählt jede Stelle als Springen.
const touches = new Map<number, 'jump' | 'duck'>()
addEventListener('pointerdown', e => {
  if (home || (e.target as Element).closest('button')) return
  const action = state.mode === 'run' && e.pointerType !== 'mouse' && e.clientX < innerWidth / 2 ? 'duck' : 'jump'
  touches.set(e.pointerId, action)
  press(action)
})
for (const type of ['pointerup', 'pointercancel'] as const) {
  addEventListener(type, e => {
    const action = touches.get(e.pointerId)
    touches.delete(e.pointerId)
    if (action && ![...touches.values()].includes(action)) input[action] = false
  })
}

answers.forEach((button, i) => { button.onclick = () => { choose(i); button.blur() } })
pauseButton.onclick = () => { setPaused(!paused); pauseButton.blur() }
soundButton.onclick = () => {
  muted = !muted
  audio.setMuted(muted)
  soundButton.textContent = muted ? 'Ton an' : 'Ton aus'
  soundButton.blur()
}
const pauseRun = () => { if (!home && state.mode === 'run') setPaused(true) }
addEventListener('blur', pauseRun)
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseRun() })

canvas.width = W
canvas.height = H
let last = performance.now()
let rest = 0
function loop(now: number) {
  rest = Math.min(rest + now - last, 100)
  last = now
  while (rest >= 1000 / 60) {
    rest -= 1000 / 60
    if (home) homeFrame++
    if (home || paused) continue
    step(state, { jump: input.jump || tapped.jump, duck: input.duck || tapped.duck })
    tapped.jump = tapped.duck = false
    audio.update(state)
  }
  if (!home) {
    draw(state)
    showStatus(state)
  }
  showMenu()
  document.body.classList.toggle('home', home)
  document.body.classList.toggle('panel', home || !cards.hidden || !choices.hidden || menu.childElementCount > 0)
  const [text, verse] = home ? drawHome(homeFrame) : telling(state)
  setText(story, paused ? 'Pause' : text)
  setText(source, paused ? '' : verse)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
