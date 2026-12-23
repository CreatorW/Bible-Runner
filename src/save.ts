import { MAX_SCORE } from './game.ts'

const KEY = 'bible-runner'
/** Beste Punktzahl je Kapitelnummer. Ein Eintrag heißt: Kapitel geschafft. */
export type Save = { best: Record<number, number>; muted: boolean }

/** Der Speicher kann fehlen, gesperrt oder beschädigt sein. Dann beginnt das Spiel von vorn. */
export function load(): Save {
  const save: Save = { best: {}, muted: false }
  try {
    const stored = JSON.parse(localStorage.getItem(KEY)!)
    save.muted = stored.muted === true
    for (const [number, points] of Object.entries(stored.best)) {
      if (Number.isInteger(points) && Number(points) >= 0 && Number(points) <= MAX_SCORE) save.best[Number(number)] = Number(points)
    }
  } catch { /* nichts gespeichert */ }
  return save
}

export function store(save: Save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save))
  } catch { /* dann gilt der Stand nur, bis das Spiel geschlossen wird */ }
}
