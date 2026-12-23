import type { Event, State } from './game.ts'

const D3 = 146.83
/** Halbtonschritte über D: Bass und Melodie, je 16 Schritte. */
const MUSIC: Record<number, { bass: (number | undefined)[]; tune: (number | undefined)[][] }> = {
  1: {
    bass: [0, , , , 7, , , , 5, , , , 7, , , ,],
    tune: [
      [12, , 16, , 19, , 16, , 21, , 19, , 16, , , ,],
      [12, , 14, , 16, , 19, , 17, , 16, , 14, , , ,],
    ],
  },
  2: {
    bass: [0, , , , 3, , , , -2, , , , -5, , , ,],
    tune: [
      [12, , , 15, 14, , 12, , 10, , , 7, , , , ,],
      [12, , , 15, 17, , 15, , 14, , 12, , , , , ,],
    ],
  },
  3: {
    bass: [0, , , 7, , , 5, , 0, , , 7, , , 5, ,],
    tune: [
      [12, , 14, 16, , 19, , , 17, , 16, 14, , 12, , ,],
      [16, , 17, 19, , 21, , , 19, , 16, 14, , 12, , ,],
    ],
  },
  4: {
    bass: [0, , 0, , 5, , 5, , 7, , 7, , 5, , 3, ,],
    tune: [
      [12, 12, , 15, , 17, 15, , 19, , 17, , 15, , 12, ,],
      [19, , 17, 15, , 17, , 12, 14, , 15, , 12, , , ,],
    ],
  },
  5: {
    bass: [0, , , , , , 7, , -4, , , , , , 3, ,],
    tune: [
      [12, , , 19, , , 15, , , , 14, , 12, , , ,],
      [12, , , 19, , , 20, , , , 19, , 15, , , ,],
    ],
  },
  6: {
    bass: [0, , , 4, , , 7, , 5, , , 9, , , 7, ,],
    tune: [
      [12, , 16, , 19, , 24, , , , 21, , 19, , , ,],
      [12, , 16, , 21, , 19, , , , 16, , 12, , , ,],
    ],
  },
  7: {
    bass: [0, , , 0, 3, , , , 5, , , 5, 7, , , ,],
    tune: [
      [12, , 15, 17, , 19, , , 17, , 15, , 12, , 10, ,],
      [12, , 15, 17, , 19, , 22, , 19, 17, , 15, , 12, ,],
    ],
  },
  9: {
    bass: [0, , , , 0, , 5, , 7, , , , 5, , 3, ,],
    tune: [
      [12, , , 14, 15, , 12, , 19, , 17, , 15, , , ,],
      [12, , , 14, 15, , 19, , 22, , 19, , 17, , 15, ,],
    ],
  },
  10: {
    bass: [0, , 0, , 7, , 0, , 5, , 5, , 7, , 7, ,],
    tune: [
      [12, , , 12, 12, , 16, , 19, , , , 16, , 19, ,],
      [12, , , 12, 12, , 16, , 19, , 21, , 19, , 24, ,],
    ],
  },
  11: {
    bass: [0, , , , 7, , , , 5, , , , 7, , , ,],
    tune: [
      [16, , 14, , 12, , 14, , 16, , 19, , 16, , , ,],
      [16, , 14, , 12, , 14, , 21, , 19, , 16, , 14, ,],
    ],
  },
  12: {
    bass: [0, , 7, , 0, , 7, , 5, , 12, , 7, , 14, ,],
    tune: [
      [12, , 16, 19, 24, , 19, , 21, , 19, 16, 14, , , ,],
      [12, , 16, 19, 24, , 26, , 28, , 26, 24, 19, , 24, ,],
    ],
  },
  13: {
    bass: [0, , , 7, , , 12, , 9, , , 5, , , 7, ,],
    tune: [
      [24, , 23, , 19, , 16, , 21, , 19, , 17, , 14, ,],
      [24, , 23, , 19, , 16, , 17, , 14, , 12, , , ,],
    ],
  },
  14: {
    bass: [0, , 0, , 3, , , , 5, , 5, , 7, , -2, ,],
    tune: [
      [12, , 15, , 19, , 17, 15, 12, , 10, , 12, , , ,],
      [12, , 15, , 19, , 22, , 24, , 22, 19, 17, , 19, ,],
    ],
  },
  15: {
    bass: [0, , , 7, , , 0, , -2, , , 5, , , -2, ,],
    tune: [
      [12, , , 15, , , 19, , 17, , , 14, , , 10, ,],
      [12, , , 15, , , 22, , 21, , , 17, , , 19, ,],
    ],
  },
  16: {
    bass: [0, , , , 7, , 8, , 0, , , , 5, , 7, ,],
    tune: [
      [12, , 13, , 16, , , 17, 16, , 13, , 12, , , ,],
      [19, , 20, , 19, , , 17, 16, , 13, , 12, , , ,],
    ],
  },
  17: {
    bass: [0, , 0, 7, , , 5, , 0, , 0, 7, , , -2, ,],
    tune: [
      [12, , 12, 14, 16, , 19, , 17, , 16, 14, 12, , , ,],
      [12, , 12, 14, 16, , 19, , 21, , 19, 17, 19, , , ,],
    ],
  },
  18: {
    bass: [0, , , , 7, , , , 5, , , , 7, , , ,],
    tune: [
      [16, , , 19, , , 24, , 21, , , 19, , , , ,],
      [17, , , 19, , , 16, , 14, , , 12, , , , ,],
    ],
  },
  19: {
    bass: [0, , 7, , 5, , 7, , 0, , 7, , 5, , 4, ,],
    tune: [
      [16, , 19, , 21, , 19, 16, 17, , 21, , 19, , , ,],
      [16, , 19, , 24, , 21, 19, 17, , 16, , 14, , 12, ,],
    ],
  },
  20: {
    bass: [0, , , 7, , , 0, , 5, , , 7, , , 5, ,],
    tune: [
      [12, , 16, , 19, , , , 21, , 19, , 16, , , ,],
      [17, , 16, , 14, , , , 16, , 14, , 12, , , ,],
    ],
  },
  21: {
    bass: [0, , , , , , , , 5, , , , , , , ,],
    tune: [
      [12, , , , 10, , , , 8, , , , 7, , , ,],
      [12, , , , 15, , , , 14, , , , 7, , , ,],
    ],
  },
  22: {
    bass: [0, , 7, 0, 5, , 7, , 0, , 7, 0, 5, , 7, ,],
    tune: [
      [12, , 16, 19, 24, , 19, , 21, , 24, 21, 19, , 16, ,],
      [17, , 21, 24, 26, , 24, , 23, , 19, 23, 24, , , ,],
    ],
  },
  23: {
    bass: [0, , 0, , 7, , 7, , 5, , 5, , 7, , 0, ,],
    tune: [
      [12, , 14, 16, , 19, , , 21, , 19, 16, , 14, , ,],
      [24, , 21, 19, , 16, , , 17, , 19, 14, , 12, , ,],
    ],
  },
  24: {
    bass: [0, , 7, , 0, , 7, , 5, , 0, , 7, , 7, ,],
    tune: [
      [12, , , 12, 14, , 16, , 17, , 16, 14, 16, , , ,],
      [19, , , 19, 21, , 19, , 17, , 14, 16, 12, , , ,],
    ],
  },
  25: {
    bass: [0, , 7, , 12, , 7, , 5, , 12, , 7, , 14, ,],
    tune: [
      [12, , 16, , 19, , 16, , 21, , 19, , 16, , 19, ,],
      [24, , 21, , 19, , 16, , 17, , 19, , 24, , , ,],
    ],
  },
  7.5: {
    bass: [0, , , , 3, , , , 5, , , , 7, , , ,],
    tune: [
      [12, , , , 15, , 14, , 12, , , , 7, , , ,],
      [12, , , , 17, , 15, , 14, , 15, , 12, , , ,],
    ],
  },
  10.5: {
    bass: [0, , 0, 7, , , 0, , 5, , 5, 3, , , 7, ,],
    tune: [
      [12, , 15, , 17, 15, 12, , 19, , , 17, 15, , 12, ,],
      [19, , 22, , 24, , 22, 19, 17, , 19, 15, 12, , , ,],
    ],
  },
  16.5: {
    bass: [0, , , 7, , , 8, , 5, , , 0, , , 7, ,],
    tune: [
      [19, , 20, 19, 17, , 16, , 17, , 19, , 16, , 13, ,],
      [12, , 13, 16, 17, , 19, , 20, , 19, 17, 16, , 12, ,],
    ],
  },
  19.5: {
    bass: [0, , , , 9, , , , 5, , , , 7, , , ,],
    tune: [
      [16, , 19, , 21, , 19, , 17, , 16, , 14, , , ,],
      [12, , 14, , 16, , 21, , 19, , 14, , 12, , , ,],
    ],
  },
  8: {
    bass: [0, , 0, , 7, , 0, , -2, , -2, , 5, , 1, ,],
    tune: [
      [12, , 13, 16, , 13, 12, , 10, , 12, , , , , ,],
      [12, , 13, 16, , 17, 19, , 17, 16, 13, , 12, , , ,],
    ],
  },
}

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
      const i = position++ % 32
      nextNote = s.frame + Math.round(66 / s.speed)
      // Wird der Lauf langsamer, wird auch die Musik leiser.
      const quiet = walk ? 0.8 : s.chapter.pace && s.chapter.pace.at(-1)!.speed < 6 ? Math.min(1, s.speed / 8) ** 2 : 1
      const bass = MUSIC[s.chapter.number].bass[i % 16]
      const tune = MUSIC[s.chapter.number].tune[i >> 4][i % 16]
      if (bass !== undefined) tone((D3 / 2) * 2 ** (bass / 12), 0.16, 0.22 * quiet, 'triangle')
      if (tune !== undefined) tone(D3 * 2 ** (tune / 12), 0.14, 0.05 * quiet)
      if (s.chased && i % 4 !== 3) tone(90, 0.05, 0.25, 'triangle', 45)
    },
  }
}
