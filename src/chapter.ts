import type { Kind } from './game.ts'
import type { Name, Person } from './sprites.ts'

export type Line = { who?: 'Mose' | 'Frau'; text: string; source: string }

/** Ein Teil einer kniffligen Stelle. `t`: So viele Bilder nach dem Beginn erreicht ihn die Figur. */
export type TrickPart = { t: number } & (
  | { pit: number } // Spalte im Boden, Breite in Bildern
  | { step: number; y: number } // Trittstein, Breite in Bildern und Höhe der Oberkante
  | {
      kind: Kind
      /** Länge, falls das Hindernis von oben hängt. */
      hang?: number
      /** Rollt der Figur mit diesem Tempo entgegen. */
      roll?: number
      /** Springt auf und ab. 0: bei Ankunft unten, 1: bei Ankunft oben. */
      hop?: number
    }
)

/** Das Besondere eines Levels: eine eigene kleine Strecke mitten im Lauf. Sie kostet keine Punkte. */
export type Extra = Pick<Partial<Chapter>, 'finds' | 'tricks' | 'platforms' | 'sparks' | 'chase' | 'pace'> & {
  /** Hier beginnt es, am Ziel des Levels erst nach dem Tippen. Mehrere Stellen sind geheime Türen: Man muss hineinspringen. */
  at: number[]
  title: string
  length: number
  story: Chapter['story']
  done: Line
  /** Landschaft, sonst die eigene, ab der Strecke `from`. */
  land?: Chapter
  from: number
  /** Es geht zurück, nach links. */
  back?: true
  /** Wer läuft, und wer hinterher. Ohne Angabe wie im Level. */
  hero?: Person | 'hero'
  crew?: Person[]
  /** Springt kurz nach der Figur, und auch er darf nicht hängen bleiben. */
  partner?: Name | Person
  /** Steht am Ende und wartet. */
  waiting?: Person
  /** Nur ein Lichtkreis ist zu sehen. Er schrumpft, Funken machen ihn wieder groß. Die Zahl verdunkelt eine helle Landschaft. */
  night?: number
  /** Böen in dieser Farbe treiben die Hindernisse schneller heran. */
  wind?: string
  /** So sehen die Funken aus. */
  item?: Name
  obstacles?: Kind[]
  /** Der Vers, Stück für Stück: das richtige Wort und ein falsches. */
  verse?: [right: string, wrong: string][]
}

/**
 * Ein Schlüsselmoment zum Selbermachen: Man bleibt stehen und spielt ihn mit der einen Taste.
 * Liegt er am Ende eines Abschnitts, kommt er nach der richtigen Antwort und vor der Meeresteilung.
 */
export type Deed = { at: number; hint: Line; done: Line } & (
  /** Dinge kommen näher. Tippen, wenn sie im Ring sind. Bei `skip` darf man nicht tippen. */
  | { kind: 'catch'; items: (Name | { skip: Name })[]; miss: Line }
  /** Halten hebt, Loslassen senkt. Es muss im goldenen Bereich bleiben. */
  | { kind: 'hold'; sprite: Name; miss: Line }
  /** Tippen heißt arbeiten. Kommt die Gefahr, muss man halten. */
  | { kind: 'guard'; sprite: Name; danger: Name; miss: Line }
  /** Schnell tippen, sonst rutscht es zurück. `near`: Jemand läuft dabei entgegen. */
  | { kind: 'pull'; sprite: Name; near?: true }
)

/** Alles, was ein Kapitel ausmacht. Strecken sind Pixel seit dem Start. */
export type Chapter = {
  /** Bleibt für immer gleich, weil der Spielstand sie kennt. Später eingefügte Level liegen dazwischen, etwa 10.5. */
  number: number
  title: string
  /** Beschreibt das Spielfeld für Screenreader. */
  scene: string
  /** Drei Abschnitte, beim Gehen (`walk`) nur einer. Am Ende der ersten beiden steht je eine Frage, am Ende des dritten der Schatz. */
  sections: { name: string; end: number }[]
  /** `action` ist die Handlung zum Mitmachen (dreimal tippen), `finds` zeigt die Fundstücke. */
  intro: (Line & { action?: string; finds?: true })[]
  /** Text ab einer Strecke. */
  story: (Line & { at: number })[]
  finds: { name: string; sprite: Name; at: number; /** Höhe, sonst FIND_Y */ y?: number; /** Liegt auch auf dem zweiten Weg. */ alsoY?: number; text: string; source: string }[]
  /** `parts`: Nach der richtigen Antwort teilt sich das Meer. */
  questions: { text: string; answers: [string, string]; right: number; yes: Line; no: string; parts?: true }[]
  /** Sind alle Herzen weg, geht es nur mit einer richtigen Antwort weiter. Fehlt, wo man nicht scheitern kann. */
  rescue?: { text: string; answers: [string, string]; right: number; source: string }[]
  goal: Line
  /** Die Brücke von dieser Geschichte zu Jesus Christus. */
  treasure: Line[]
  /** Fehlt nur, wenn `walk` gesetzt ist. */
  treasureSprite?: Name
  /** Feste Stellen, die man üben muss. Wer scheitert, beginnt an der Stelle neu. */
  tricks: { at: number; hint: string; source?: string; parts: TrickPart[] }[]
  /** Ab hier erscheinen Texte erst in fremden Zeichen und werden dann lesbar. */
  garbleFrom?: number
  /** Ebenen, auf denen man landen und weiterlaufen kann. `y` ist die Oberkante. */
  platforms?: { at: number; w: number; y: number; /** So hoch, dass darunter ein eigener Weg mit Hindernissen läuft. */ over?: boolean }[]
  extra?: Extra
  /** Hindernisse je Abschnitt. */
  obstacles?: Kind[][]
  /** Hier beginnt jede Runde. Von Runde zu Runde stehen die Hindernisse dichter. */
  rounds?: number[]
  deeds?: Deed[]
  /** Hier bleibt man stehen und wirft im richtigen Moment. */
  sling?: { at: number; hint: Line; miss: Line; hit: Line }
  /** Hier darf man nicht tippen, bis alle `stages` vorbei sind. Wer tippt, beginnt die laufende von vorn. */
  still?: { at: number; stages: Line[]; hush: Line; done: Line }
  /** Hier wird geschlichen: Gedrückt halten heißt stehen bleiben, solange ein Löwe wach ist. */
  sneak?: { from: number; to: number; hint: Line; warn: Line; caught: Line; done: Line }
  /** Lücken im Weg. Die gesammelten Funken sind Steine und schließen sie, was fehlt, muss man überspringen. */
  gaps?: number[]
  /** Der Weg teilt sich in oben und unten. Nur einer ist frei, ein Licht zeigt ihn. */
  forks?: { at: number; up: boolean; kind?: Kind }[]
  /** Tempo an festen Stellen, dazwischen gleitend. Ohne Angabe wird der Lauf langsam schneller. */
  pace?: { at: number; speed: number }[]
  /** Hier wird ausgeteilt: Tippen, wenn man vor einem Gast steht. */
  serve?: { from: number; to: number; guests: number[]; hint: Line; missed: Line; done: Line }
  /** Nur gehen: kein Sprung, keine Punkte, keine Truhe. Ab `silentFrom` schweigt die Musik, der Text steht ganz am Schluss. */
  walk?: Line & { silentFrom: number }
  /** Wettlauf: Bis hier läuft jemand mit. Wer stolpert, fällt zurück. */
  race?: { until: number }
  /** Bis hier läuft die Figur nach links, dann dreht sich das Bild um. */
  leftUntil?: number
  /** Ab `from` holt der Verfolger auf, ab `until` fällt er zurück. */
  chase?: { from: number[]; until: number; caught: string }
  /** Mitte jeder Funkenreihe. Ersetzt die Punkte fürs Nicht-Stolpern. */
  sparks?: number[]
  /** Worte in fremder Schrift. Wer hineinspringt, macht sie lesbar. Sie zählen wie Funken. */
  words?: { at: number; text: string }[]
  /** Name der Funken im Ergebnis, sonst „Funken“. */
  sparkName?: string
  /**
   * Bei `to` geht es zurück nach `from`, bis `need` Funken gesammelt sind. Sie wachsen jedes Mal nach.
   * Nach `laps` Runden öffnet sich der Weg trotzdem, damit niemand stecken bleibt.
   */
  loop?: { from: number; to: number; need: number; laps: number; again(got: number): Line; grace: Line }
  /** Die Funken liegen am Boden, und `enough` davon sind genug. Jeder weitere macht langsam und kostet Punkte. */
  ration?: { enough: number; full: Line; tooMuch: Line }
}
