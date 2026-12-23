import type { Chapter } from '../chapter.ts'

/** Das Geld ist weg, der Sohn hütet Schweine. */
export const HUNGRY = 8000
/** Hier kehrt er um. */
export const TURN = 13900
export const HOME = 17000
export const PARTY = 26000

export const lostSon: Chapter = {
  number: 19.5,
  title: 'Der verlorene Sohn',
  scene: 'Der Sohn läuft zuerst nach links, weit weg von zu Hause. Bei den Schweinen kehrt er um und läuft nach rechts, zurück zu seinem Vater',
  sections: [{ name: 'Weit weg', end: HUNGRY }, { name: 'Bei den Schweinen', end: HOME }, { name: 'Zu Hause', end: PARTY }],
  intro: [
    { text: 'Jesus isst mit Menschen, über die andere schimpfen. Da erzählt er eine Geschichte.', source: 'Lukas 15,1–3' },
    { text: 'Ein Vater hat zwei Söhne. Der jüngere sagt: Gib mir jetzt schon, was ich einmal erbe!', source: 'Lukas 15,11–12' },
    { text: 'Der Vater gibt es ihm. Der Sohn packt alles zusammen.', source: 'Lukas 15,12–13', action: 'Tippe und pack das Bündel' },
    { text: 'Achtung, er läuft weg von zu Hause! Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Der Sohn zieht los in ein fernes Land. Immer weiter weg von seinem Vater.', source: 'Lukas 15,13' },
    { at: 4300, text: 'Er lebt, wie es ihm gefällt, und wirft sein Geld zum Fenster hinaus.', source: 'Lukas 15,13' },
    { at: 7000, text: 'Alles ist weg! Und dann kommt auch noch eine große Hungersnot.', source: 'Lukas 15,14' },
    { at: HUNGRY, text: 'Nun muss er draußen auf dem Feld Schweine hüten.', source: 'Lukas 15,15' },
    { at: 11700, text: 'Er will sogar das Schweinefutter essen, solchen Hunger hat er. Aber keiner gibt ihm etwas.', source: 'Lukas 15,16' },
    { at: TURN - 100, text: 'Da denkt er nach: Bei meinem Vater hat jeder genug Brot! Ich will zu ihm gehen. Er kehrt um!', source: 'Lukas 15,17–18' },
    { at: 16000, text: 'Er überlegt: Ich sage zu ihm: Vater, ich habe Unrecht getan. Ich bin es nicht wert, dein Sohn zu sein.', source: 'Lukas 15,18–19' },
    { at: HOME, text: 'Der Sohn sagt: Vater, ich habe Unrecht getan, gegen Gott und gegen dich.', source: 'Lukas 15,21' },
    { at: 20200, text: 'Aber der Vater ruft: Schnell, holt das beste Kleid für meinen Sohn!', source: 'Lukas 15,22' },
    { at: 23000, text: 'Der Vater sagt: Mein Sohn war tot und lebt wieder. Er war verloren und ist gefunden!', source: 'Lukas 15,24' },
  ],
  finds: [
    { name: 'Geld', sprite: 'coins', at: 1800, text: 'Geld! Das ist sein Teil vom Erbe.', source: 'Lukas 15,12' },
    { name: 'Becher', sprite: 'wineCup', at: 5000, text: 'Ein Becher! In der Fremde gibt er alles aus, was er hat.', source: 'Lukas 15,13' },
    { name: 'Schote', sprite: 'pod', at: 9000, text: 'Eine Schote! Damit werden die Schweine satt, aber nicht der Sohn.', source: 'Lukas 15,16' },
    { name: 'Brot', sprite: 'bread', at: 14950, text: 'Brot! Bei seinem Vater haben sogar die Arbeiter mehr als genug.', source: 'Lukas 15,17' },
    { name: 'Ring', sprite: 'ring', at: 19400, text: 'Ein Ring! Der Vater lässt ihn seinem Sohn an den Finger stecken.', source: 'Lukas 15,22' },
    { name: 'Schuhe', sprite: 'sandal', at: 24050, text: 'Schuhe! Auch die bekommt der Sohn.', source: 'Lukas 15,22' },
  ],
  questions: [
    {
      text: 'Der Sohn hat kein Geld mehr und nichts zu essen. Was macht er zuerst?',
      answers: ['Er sucht sich Arbeit', 'Er geht sofort nach Hause'], right: 0,
      yes: { text: 'Richtig! Ein Mann schickt ihn auf seine Felder, zu den Schweinen.', source: 'Lukas 15,15' },
      no: 'Noch nicht ganz: Bis er an zu Hause denkt, dauert es noch.',
    },
    {
      text: 'Der Sohn ist noch weit weg, da sieht ihn sein Vater. Was macht der Vater?',
      answers: ['Er schließt die Tür zu', 'Er läuft ihm entgegen'], right: 1,
      yes: { text: 'Richtig! Der Vater hat Mitleid mit ihm und läuft los.', source: 'Lukas 15,20' },
      no: 'Noch nicht ganz: Jesus erzählt von einem Vater, der seinen Sohn sehr lieb hat.',
    },
  ],
  rescue: [
    { text: 'Was will der jüngere Sohn von seinem Vater haben?', answers: ['Sein Erbe', 'Ein Schwert'], right: 0, source: 'Lukas 15,12' },
    { text: 'Welche Tiere hütet der Sohn in der Fremde?', answers: ['Schafe', 'Schweine'], right: 1, source: 'Lukas 15,15' },
    { text: 'Was lässt der Vater seinem Sohn an den Finger stecken?', answers: ['Einen Ring', 'Einen Faden'], right: 0, source: 'Lukas 15,22' },
  ],
  goal: { text: 'Geschafft! Der Sohn ist wieder zu Hause, und alle feiern ein Fest.', source: 'Lukas 15,23–24' },
  treasure: [
    { text: 'So ist Gott: Im Himmel ist große Freude über jeden, der umkehrt.', source: 'Lukas 15,7.10' },
    { text: 'Manche schimpften, weil Jesus sich um solche Menschen kümmerte. Aber gerade für sie ist er gekommen.', source: 'Lukas 15,1–2 und 5,32' },
    { text: 'Jesus sucht und rettet, was verloren ist. Durch ihn finden wir nach Hause zum Vater.', source: 'Lukas 19,10 und Johannes 14,6' },
  ],
  treasureSprite: 'ring',
  deeds: [
    {
      at: 11150, kind: 'catch', items: ['pig', 'pig', 'pig', 'pig', 'pig', 'pig'],
      hint: { text: 'Die Schweine haben Hunger! Tippe, wenn eins im Ring ist, und gib ihm Schoten.', source: 'Lukas 15,15–16' },
      miss: { text: 'Das eine hat noch nichts! Es kommt noch einmal.', source: 'Lukas 15,15–16' },
      done: { text: 'Die Schweine sind satt. Und der Sohn? Ihm gibt keiner etwas.', source: 'Lukas 15,16' },
    },
    {
      at: HOME, kind: 'pull', sprite: 'fatherB', near: true,
      hint: { text: 'Da kommt der Vater! Tippe ganz schnell und lauf ihm entgegen.', source: 'Lukas 15,20' },
      done: { text: 'Der Vater fällt ihm um den Hals und küsst ihn!', source: 'Lukas 15,20' },
    },
  ],
  tricks: [
    { at: 2500, hint: 'Weg von hier, in ein fernes Land! Über Gräben und Steine.', source: 'Lukas 15,13', parts: [
      { t: 76, kind: 'rock' }, { t: 111, pit: 20 }, { t: 160, kind: 'boulder' }, { t: 196, kind: 'bush' },
    ] },
    { at: 5600, hint: 'Feiern, feiern, feiern! Bald ist das ganze Geld weg.', source: 'Lukas 15,13', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'barrel', roll: 4 }, { t: 147, kind: 'jars' }, { t: 183, kind: 'barrel', roll: 2 },
    ] },
    { at: 9250, hint: 'Überall Hungersnot! Die Erde ist trocken und rissig.', source: 'Lukas 15,14', parts: [
      { t: 76, pit: 20 }, { t: 120, kind: 'thorns' }, { t: 156, pit: 18 },
    ] },
    { at: 11900, hint: 'Durch Dornen und Gestrüpp hinter den Schweinen her!', source: 'Lukas 15,15', parts: [
      { t: 76, kind: 'thorns' }, { t: 112, kind: 'bush' }, { t: 147, kind: 'rock' },
    ] },
    { at: 15300, hint: 'Er macht sich auf den Weg! Weit ist es nach Hause.', source: 'Lukas 15,20', parts: [
      { t: 76, kind: 'boulder' }, { t: 112, kind: 'rock' },
    ] },
    { at: 21000, hint: 'Ein großes Fest! Krüge und Karren stehen überall im Weg.', source: 'Lukas 15,23–24', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'cart', roll: 4 }, { t: 148, kind: 'barrel', roll: 2 }, { t: 184, kind: 'jars' },
    ] },
  ],
  leftUntil: TURN,
  obstacles: [
    ['rock', 'bush', 'jars', 'barrel'],
    ['thorns', 'rock', 'boulder', 'bush'],
    ['jars', 'cart', 'bush', 'barrel'],
  ],
  extra: {
    at: [PARTY], title: 'Der ältere Bruder', length: 8000, from: 17600, hero: 'brother', waiting: 'father', obstacles: ['sheaf', 'cart', 'rock'],
    story: [
      { at: 0, text: 'Der ältere Sohn kommt vom Feld. Er hört Musik und Tanz.', source: 'Lukas 15,25' },
      { at: 4500, text: 'Er wird zornig und will nicht hineingehen. Da kommt sein Vater heraus und bittet ihn.', source: 'Lukas 15,28' },
    ],
    tricks: [{ at: 2600, hint: 'Vom Feld nach Hause, zwischen den Garben hindurch!', parts: [
      { t: 76, kind: 'sheaf' }, { t: 112, kind: 'cart', roll: 3 }, { t: 148, kind: 'sheaf' }, { t: 184, kind: 'rock' },
    ] }],
    done: { text: 'Der Vater sagt: Mein Kind, du bist immer bei mir. Alles, was mir gehört, gehört auch dir.', source: 'Lukas 15,31' },
  },
}
