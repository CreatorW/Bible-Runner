import type { Kind } from './game.ts'
import type { Name } from './sprites.ts'

export type Line = { who?: 'Mose' | 'Frau'; text: string; source: string }

/** Alles, was ein Kapitel ausmacht. Strecken sind Pixel seit dem Start. */
export type Chapter = {
  number: number
  title: string
  /** Beschreibt das Spielfeld für Screenreader. */
  scene: string
  /** Drei Abschnitte. Am Ende der ersten beiden steht je eine Frage, am Ende des dritten der Schatz. */
  sections: { name: string; end: number }[]
  /** `action` ist die Handlung zum Mitmachen (dreimal tippen), `finds` zeigt die Fundstücke. */
  intro: (Line & { action?: string; finds?: true })[]
  /** Text ab einer Strecke. */
  story: (Line & { at: number })[]
  finds: { name: string; sprite: Name; at: number; text: string; source: string }[]
  /** `parts`: Nach der richtigen Antwort teilt sich das Meer. */
  questions: { text: string; answers: [string, string]; right: number; yes: Line; no: string; parts?: true }[]
  goal: Line
  /** Die Brücke von dieser Geschichte zu Jesus Christus. */
  treasure: Line[]
  treasureSprite: Name
  /** Hindernisse je Abschnitt. */
  obstacles?: Kind[][]
  /** Ab `from` holt der Verfolger auf, ab `until` fällt er zurück. */
  chase?: { from: number[]; until: number; caught: string }
  /** Mitte jeder Funkenreihe. Ersetzt die Punkte fürs Nicht-Stolpern. */
  sparks?: number[]
}
