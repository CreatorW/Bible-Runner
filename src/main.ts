import { createAudio } from './audio.ts'
import { DESERT, END, H, SEA, STUCK, W, newGame, step, type State } from './game.ts'
import { createRenderer } from './render.ts'
import { INTRO } from './story.ts'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const canvas = $<HTMLCanvasElement>('game')
const story = $('story')
const source = $('source')
const progress = $('progress')
const parts = progress.querySelectorAll('i')
const lead = $('lead')
const pauseButton = $<HTMLButtonElement>('pause')
const soundButton = $<HTMLButtonElement>('sound')

const draw = createRenderer(canvas, matchMedia('(prefers-reduced-motion: reduce)').matches)
const audio = createAudio()
const newSeed = () => Math.floor(Math.random() * 2 ** 31)
let state = newGame(newSeed())
let paused = false
let muted = false
const input = { jump: false, duck: false }
/** Ein kurzes Tippen kann zwischen zwei Bildern liegen und gilt darum für mindestens einen Schritt. */
const tapped = { jump: false, duck: false }

function telling(s: State): [text: string, source: string] {
  switch (s.mode) {
    case 'title': {
      const { who, text, source } = INTRO[s.line]
      const next = s.line === INTRO.length - 1 ? 'Tippe zum Loslaufen' : `Tippe für weiter (${s.line + 1}/${INTRO.length})`
      return [who ? `${who}: „${text}“` : text, source ? `${source} · ${next}` : next]
    }
    case 'shore': return ['Vor euch das Meer, hinter euch das Heer. „Fürchtet euch nicht, stehet fest.“ Springen hebt den Stab.', '2. Mose 14,10–16']
    case 'parting': return ['Der HERR treibt das Meer durch einen starken Ostwind zurück.', '2. Mose 14,21']
    case 'caught': return ['Die Streitwagen haben euch eingeholt. Weiter geht es am letzten Kontrollpunkt.', '']
    case 'end': return [`Frei! „Das Wasser war ihnen für Mauern zur Rechten und zur Linken.“ ${s.stumbles === 0 ? 'Du bist nie gestolpert.' : `Gestolpert: ${s.stumbles}-mal.`}`, '2. Mose 14,29']
  }
  if (s.dist >= STUCK) return ['Im Morgengrauen stoßen die Räder von den Wagen. Gleich seid ihr drüben!', '2. Mose 14,24–25']
  if (s.dist >= SEA) return s.chased
    ? ['Die Streitwagen folgen euch ins Meer.', '2. Mose 14,23']
    : ['Auf trockenem Boden mitten durchs Meer. Die Wolke steht zwischen euch und dem Heer.', '2. Mose 14,19–22']
  if (s.dist >= DESERT) return s.chased
    ? ['Der Pharao bereut es und jagt euch nach. Wer stolpert, verliert Vorsprung!', '2. Mose 14,5–9']
    : ['Eine Feuersäule leuchtet euch in der Nacht voran.', '2. Mose 13,21']
  if (s.dist > 2500) return ['Hohe Vögel: ducken. Tiefe Vögel: springen.', '2. Mose 12,31–42']
  return ['Passahnacht. Das Blut an den Türpfosten schützt Israels Häuser. Jetzt brecht ihr auf!', '2. Mose 12']
}

function setText(element: HTMLElement, text: string) {
  if (element.textContent !== text) element.textContent = text
}

function showStatus(s: State) {
  const marks = [0, DESERT, SEA, END]
  parts.forEach((part, i) => {
    const done = Math.max(0, Math.min(1, (s.dist - marks[i]) / (marks[i + 1] - marks[i])))
    part.style.setProperty('--fill', `${done * 100}%`)
    part.parentElement!.classList.toggle('here', s.dist >= marks[i])
  })
  progress.ariaValueNow = String(Math.floor((s.dist / END) * 100))
  lead.style.visibility = s.chased ? 'visible' : 'hidden'
  lead.classList.toggle('low', s.lead <= 34)
  lead.querySelector('i')!.style.setProperty('--fill', `${s.lead}%`)
}

function setPaused(value: boolean) {
  paused = value
  input.jump = input.duck = false
  pauseButton.textContent = paused ? 'Weiter' : 'Pause'
}

function restart() {
  if (state.mode !== 'end' || state.modeFrame < 180) return false
  state = newGame(newSeed())
  state.mode = 'run' // Den Einstieg kennt man beim zweiten Lauf schon.
  return true
}

function press(action: 'jump' | 'duck') {
  audio.unlock()
  if (paused) return setPaused(false)
  if (restart()) return
  input[action] = tapped[action] = true
}

const KEYS: Record<string, 'jump' | 'duck'> = { Space: 'jump', ArrowUp: 'jump', KeyW: 'jump', ArrowDown: 'duck', KeyS: 'duck' }
addEventListener('keydown', e => {
  if (e.target instanceof HTMLButtonElement && (e.code === 'Space' || e.code === 'Enter')) return
  if (e.code === 'KeyP' && !e.repeat) return setPaused(!paused)
  if (e.code === 'KeyM' && !e.repeat) return soundButton.click()
  const action = KEYS[e.code]
  if (!action) return
  e.preventDefault()
  if (!e.repeat) press(action)
})
addEventListener('keyup', e => {
  const action = KEYS[e.code]
  if (action) input[action] = false
})

// Berühren: links ducken, rechts springen. Vor dem Lauf zählt jede Stelle als Springen.
const touches = new Map<number, 'jump' | 'duck'>()
addEventListener('pointerdown', e => {
  if ((e.target as Element).closest('button')) return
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

pauseButton.onclick = () => { setPaused(!paused); pauseButton.blur() }
soundButton.onclick = () => {
  muted = !muted
  audio.setMuted(muted)
  soundButton.textContent = muted ? 'Ton an' : 'Ton aus'
  soundButton.blur()
}
const pauseRun = () => { if (state.mode === 'run') setPaused(true) }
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
    if (paused) continue
    step(state, { jump: input.jump || tapped.jump, duck: input.duck || tapped.duck })
    tapped.jump = tapped.duck = false
    audio.update(state)
  }
  draw(state)
  showStatus(state)
  const [text, verse] = telling(state)
  const again = state.mode === 'end' && state.modeFrame >= 180 ? ' Tippe für einen neuen Lauf.' : ''
  setText(story, paused ? 'Pause. Tippe zum Weiterlaufen.' : text + again)
  setText(source, paused ? '' : verse)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
