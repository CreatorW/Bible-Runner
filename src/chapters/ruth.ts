import type { Chapter } from '../chapter.ts'

export const FIELD = 8000
export const MORNING = 13500
export const EVENING = 16600
export const TOWN = 17000
export const PROMISED = 21900
export const FAMILY = 26000

const NEED = 25

export const ruth: Chapter = {
  number: 11,
  title: 'Rut',
  scene: 'Rut läuft nach rechts, von Moab über das Gerstenfeld bis nach Bethlehem',
  sections: [{ name: 'Moab', end: FIELD }, { name: 'Feld', end: TOWN }, { name: 'Bethlehem', end: FAMILY }],
  intro: [
    { text: 'Nach Josua dreht sich Israel im Kreis: Gott vergessen, Not, Hilferuf, Rettung. Und wieder von vorn.', source: 'Richter 2,10–19' },
    { text: 'In dieser Zeit lebt Rut in Moab. Ihr Mann ist gestorben. Ihre Schwiegermutter Noomi will heim nach Bethlehem.', source: 'Rut 1,1–7' },
    { text: 'Rut sagt: „Wo du hingehst, da will ich auch hingehen. Dein Gott ist mein Gott.“', source: 'Rut 1,16', action: 'Tippe und pack das Bündel' },
    { text: 'Auf dem Feld läufst du im Kreis, bis du genug Ähren hast. Finde diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Rut lässt alles zurück und geht mit Noomi.', source: 'Rut 1,18–19' },
    { at: 5700, text: 'Der Weg ist weit. Aber Rut lässt Noomi nicht allein.', source: 'Rut 1,14–18' },
    { at: FIELD, text: 'Endlich in Bethlehem! Dort beginnt gerade die Gerstenernte.', source: 'Rut 1,22' },
    { at: 9600, text: 'Gottes Regel sagt: Lasst Ähren liegen für die Armen und die Fremden.', source: '3. Mose 19,9–10' },
    { at: MORNING, text: `Rut sammelt vom Morgen bis zum Abend. Sie braucht ${NEED} Ähren.`, source: 'Rut 2,7.17' },
    { at: EVENING, text: 'Genug Ähren! Rut bringt Noomi das Korn nach Hause.', source: 'Rut 2,17–18' },
    { at: TOWN, text: 'Noomi freut sich: Boas ist mit uns verwandt! Er ist ein Löser, er darf uns helfen.', source: 'Rut 2,20' },
    { at: PROMISED, text: 'Am Stadttor verspricht Boas vor allen Leuten: Ich sorge für Rut und Noomi!', source: 'Rut 4,1–10' },
    { at: 24800, text: 'Rut und Boas heiraten und bekommen einen Sohn. Er heißt Obed.', source: 'Rut 4,13–17' },
  ],
  finds: [
    { name: 'Brot', sprite: 'bread', at: 1800, text: 'Brot! Noomi hat gehört, dass es in Bethlehem wieder genug zu essen gibt.', source: 'Rut 1,6' },
    { name: 'Herz', sprite: 'heart', at: 5000, text: 'Ein Herz! Rut hält zu Noomi, auch wenn es schwer wird.', source: 'Rut 1,16–17' },
    { name: 'Sichel', sprite: 'sickle', at: 9000, text: 'Eine Sichel! Die Arbeiter schneiden das Korn. Was liegen bleibt, darf Rut aufheben.', source: 'Rut 2,3' },
    { name: 'Krug', sprite: 'waterJar', at: 10500, text: 'Ein Wasserkrug! Boas sagt zu Rut: Wenn du Durst hast, dann trink.', source: 'Rut 2,9' },
    { name: 'Schuh', sprite: 'sandal', at: 19400, text: 'Ein Schuh! Wer damals etwas fest versprach, gab dem anderen seinen Schuh.', source: 'Rut 4,7–8' },
    { name: 'Krone', sprite: 'crown', at: 24050, y: 8, text: 'Eine Krone! Ruts Urenkel wird einmal König: David.', source: 'Rut 4,17' },
  ],
  questions: [
    {
      text: 'Rut ist fremd in Bethlehem. Sie und Noomi haben nichts zu essen. Was macht Rut?',
      answers: ['Sie sammelt Ähren für beide', 'Sie läuft zurück nach Moab'], right: 0,
      yes: { text: 'Richtig! Rut hilft Noomi und geht auf ein Feld. Es gehört Boas.', source: 'Rut 2,2–3' },
      no: 'Noch nicht ganz: Was hat Rut Noomi auf dem Weg versprochen?',
    },
    {
      text: 'Boas gehört das Feld. Rut ist arm und kommt aus einem fremden Land. Was macht Boas?',
      answers: ['Er schickt sie weg', 'Er gibt ihr sogar extra viel'], right: 1,
      yes: { text: 'Richtig! Er lässt extra Ähren für sie fallen und teilt sein Essen mit ihr.', source: 'Rut 2,14–16' },
      no: 'Noch nicht ganz: Boas hat gehört, wie gut Rut zu Noomi ist. Wie behandelt er sie wohl?',
    },
  ],
  rescue: [
    { text: 'Mit wem geht Rut nach Bethlehem?', answers: ['Mit Noomi', 'Mit Sara'], right: 0, source: 'Rut 1,22' },
    { text: 'Was sammelt Rut auf dem Feld?', answers: ['Steine', 'Ähren'], right: 1, source: 'Rut 2,17' },
    { text: 'Wie heißt der Sohn von Rut und Boas?', answers: ['Obed', 'Josef'], right: 0, source: 'Rut 4,17' },
  ],
  goal: { text: 'Geschafft! Rut kam als Fremde. Jetzt hat sie eine Familie und gehört zu Gottes Volk.', source: 'Rut 2,12 und 4,13–15' },
  treasure: [
    { text: 'Boas war ein Löser. Er bezahlte, damit Rut und Noomi wieder ein Zuhause hatten.', source: 'Rut 4,9–10' },
    { text: 'Rut wurde die Urgroßmutter von König David. Und viele Jahre später kam in Bethlehem Jesus zur Welt!', source: 'Matthäus 1,5–6 und Lukas 2,4–7' },
    { text: 'Jesus ist unser Löser. Er bezahlte mit seinem Leben, damit wir zu Gottes Familie gehören.', source: 'Epheser 1,5–7' },
  ],
  treasureSprite: 'crown',
  sparks: [14500, 15700],
  loop: {
    from: MORNING, to: EVENING, need: NEED, laps: 5,
    again: got => ({ text: `Es war Abend, jetzt ist ein neuer Morgen. Rut hat ${got} von ${NEED} Ähren.`, source: 'Rut 2,17.23' }),
    grace: { text: 'Boas lässt extra Ähren für Rut liegen. Jetzt hat sie genug!', source: 'Rut 2,15–16' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 16690, kind: 'pull', sprite: 'sheaf',
    hint: { text: 'Rut klopft am Abend die Körner aus den Ähren! Tippe ganz schnell.', source: 'Rut 2,17' },
    done: { text: 'Ein ganzer Korb voll Gerste! Das reicht für viele Tage.', source: 'Rut 2,17' },
  }],
  tricks: [    { at: 2500, hint: 'Noomi und Rut gehen zurück ins Land Juda. Der Weg ist steil!', source: 'Rut 1,7', parts: [
      { t: 76, pit: 18 }, { t: 118, kind: 'boulder' }, { t: 154, pit: 22 }, { t: 202, kind: 'rockfall', roll: 5 }, { t: 238, kind: 'bush' }, { t: 274, kind: 'rock' },
    ] },
    { at: 5850, hint: 'Noomi sagt: Kehr um! Aber Rut geht mit, Schritt für Schritt.', source: 'Rut 1,15–16', parts: [
      { t: 80, pit: 130 }, { t: 92, step: 22, y: 122 }, { t: 132, step: 22, y: 106 }, { t: 172, step: 22, y: 116 },
    ] },
    { at: 11700, hint: 'Rut sammelt hinter den Schnittern her! Zwischen den Garben kommen Karren.', source: 'Rut 2,7', parts: [
      { t: 76, kind: 'sheaf' }, { t: 114, kind: 'cart', roll: 4 }, { t: 152, kind: 'sheaf' }, { t: 187, kind: 'cart', roll: 6 },
    ] },
    { at: 17550, hint: 'Rut trägt ihr Korn in die Stadt! Vorsicht, Karren.', source: 'Rut 2,18', parts: [
      { t: 76, kind: 'cart', roll: 5 }, { t: 111, kind: 'jars' }, { t: 147, kind: 'cart', roll: 2 },
    ] },
    { at: 20600, hint: 'Rut geht hinunter zur Tenne! Über die Felsstufen und dann weit hinab.', source: 'Rut 3,6', parts: [
      { t: 80, pit: 96 }, { t: 93, step: 22, y: 106 }, { t: 134, step: 20, y: 74 }, { t: 222, kind: 'jars' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'rockfall'],
    ['sheaf', 'jars', 'bush', 'cart'],
    ['jars', 'rock', 'cart', 'bush'],
  ],
  extra: {
    at: [16800], title: 'Zurück zu Noomi', length: 8000, from: 16600, back: true, hero: 'rut', waiting: 'noomi', obstacles: ['sheaf', 'rock', 'bird'],
    story: [
      { at: 0, text: 'Es ist Abend. Rut läuft mit dem Korn zurück zu Noomi.', source: 'Rut 2,17–18' },
      { at: 5500, text: 'Auch von ihrem Essen hat sie etwas für Noomi aufgehoben.', source: 'Rut 2,18' },
    ],
    tricks: [{ at: 3300, hint: 'Vorsicht, Karren! Dazwischen ist ein Graben.', parts: [
      { t: 76, kind: 'sheaf' }, { t: 112, pit: 18 }, { t: 158, kind: 'cart', roll: 4 }, { t: 196, kind: 'sheaf' }, { t: 232, kind: 'cart', roll: 2 },
    ] }],
    done: { text: 'Noomi staunt: Gesegnet sei, der so freundlich zu dir war!', source: 'Rut 2,19' },
  },
}
