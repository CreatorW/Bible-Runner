import type { Event, State } from './game.ts'
import { MUSIC } from './music.ts'

const D3 = 146.83
export function createAudio() {
  let context: AudioContext | undefined
  let master: GainNode
  let muted = false
  let nextNote = 0
  let position = 0

  function tone(freq: number, length: number, volume: number, type: OscillatorType = 'square', slideTo = freq, delay = 0) {
    if (!context) return
    const start = context.currentTime + delay
    const osc = context.createOscillator()
    const gain = context.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    osc.frequency.exponentialRampToValueAtTime(slideTo, start + length)
    gain.gain.setValueAtTime(volume, start)
    gain.gain.exponentialRampToValueAtTime(0.001, start + length)
    osc.connect(gain).connect(master)
    osc.start(start)
    osc.stop(start + length)
  }

  function noise(length: number, volume: number) {
    if (!context) return
    const buffer = context.createBuffer(1, context.sampleRate * length, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / data.length)
    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const gain = context.createGain()
    source.buffer = buffer
    filter.frequency.value = 900
    gain.gain.value = volume
    source.connect(filter).connect(gain).connect(master)
    source.start()
  }

  const chord = (steps: number[], gap: number) => steps.forEach((n, i) => tone(D3 * 2 * 2 ** (n / 12), 0.35, 0.12, 'square', undefined, i * gap))

  let sparks = 0
  const effects: Record<Event, () => void> = {
    spark: () => tone(D3 * 4 * 2 ** ([0, 4, 7, 12, 16][sparks++ % 5] / 12), 0.12, 0.07),
    jump: () => tone(330, 0.12, 0.1, 'square', 620),
    stumble: () => tone(170, 0.25, 0.2, 'sawtooth', 60),
    caught: () => tone(220, 0.8, 0.2, 'sawtooth', 50),
    checkpoint: () => chord([0, 4, 7, 12], 0.08),
    chase: () => [0, 0.18, 0.36].forEach(t => tone(D3 * 1.5, 0.16, 0.2, 'sawtooth', undefined, t)),
    paint: () => tone(260, 0.12, 0.12, 'triangle', 200),
    find: () => chord([12, 16, 19, 24], 0.06),
    right: () => chord([7, 12, 16], 0.09),
    wrong: () => chord([5, 1], 0.16),
    treasure: () => chord([0, 7, 12, 16, 19], 0.1),
    part: () => noise(3.4, 0.7),
    stuck: () => chord([12, 7, 12], 0.1),
    end: () => { chord([0, 4, 7, 12, 16, 19, 24], 0.14); setTimeout(() => noise(2, 0.4), 1500) },
  }

  return {
    /** Browser erlauben Ton erst nach einer Eingabe. */
    unlock() {
      if (!context) {
        context = new AudioContext()
        master = context.createGain()
        master.gain.value = muted ? 0 : 0.6
        master.connect(context.destination)
      }
      if (context.state === 'suspended') void context.resume()
    },
    setMuted(value: boolean) {
      muted = value
      if (context) master.gain.value = muted ? 0 : 0.6
    },
    /** Ein neuer Lauf zählt seine Bilder wieder ab null. */
    reset() {
      nextNote = position = sparks = 0
    },
    update(s: State) {
      for (const event of s.events) effects[event]()
      const { walk } = s.chapter
      if (s.mode !== 'run' || s.frame < nextNote || (walk && (!s.busy || s.dist > walk.silentFrom))) return
      const { tune, bass } = MUSIC[s.chapter.number]
      const i = position++ % tune.length
      nextNote = s.frame + Math.round(90 / s.speed)
      // Wird der Lauf langsamer, wird auch die Musik leiser.
      const quiet = walk ? 0.8 : s.chapter.pace && s.chapter.pace.at(-1)!.speed < 6 ? Math.min(1, s.speed / 8) ** 2 : 1
      const play = (song: string, base: number, volume: number, type: OscillatorType) => {
        if (song[i] === '.') return
        const steps = 1 + song.slice(i + 1).match(/^\.*/)![0].length
        tone(base * 2 ** ((parseInt(song[i], 36) - 6) / 12), (steps * 1.5) / s.speed, volume * quiet, type)
      }
      play(bass, D3 / 2, 0.22, 'triangle')
      play(tune, D3, 0.05, 'square')
      if (s.chased && i % 4 !== 3) tone(90, 0.05, 0.25, 'triangle', 45)
    },
  }
}
