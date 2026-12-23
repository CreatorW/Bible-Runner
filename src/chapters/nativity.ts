import type { Chapter } from '../chapter.ts'

export const GLORY = 8000
export const CHOIR = 13500
export const TOWN = 17000
export const MANGER = 26000

export const nativity: Chapter = {
  number: 18,
  title: 'Geburt',
  scene: 'Ein Hirte läuft nachts nach rechts über die Felder, einem Freund mit Laterne nach, bis zur Krippe in Bethlehem',
  sections: [{ name: 'Nachtwache', end: GLORY }, { name: 'Engel', end: TOWN }, { name: 'Bethlehem', end: MANGER }],
  intro: [
    { text: 'Kaiser Augustus will alle Menschen zählen lassen. Jeder muss in die Stadt seiner Familie.', source: 'Lukas 2,1–3' },
    { text: 'Darum gehen Maria und Josef nach Bethlehem, in Davids Stadt. Maria bekommt bald ein Kind.', source: 'Lukas 2,4–5' },
    { text: 'Du bist ein Hirte bei Bethlehem. In der Nacht passt du auf die Schafe auf.', source: 'Lukas 2,8', action: 'Tippe, um Feuer zu machen' },
    { text: 'Dein Freund läuft mit der Laterne voraus. Folge dem Licht, oben oder unten! Und finde das hier.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Draußen auf dem Feld bewachen Hirten ihre Herde.', source: 'Lukas 2,8' },
    { at: 5700, text: 'Ganz in der Nähe, in Bethlehem, bringt Maria ihr erstes Kind zur Welt.', source: 'Lukas 2,6–7' },
    { at: GLORY, text: 'Der Engel sagt: Es ist Christus, der Herr, in der Stadt Davids!', source: 'Lukas 2,11' },
    { at: 9900, text: 'Daran erkennt ihr ihn: Ihr findet ein Kind in Windeln, das in einer Krippe liegt.', source: 'Lukas 2,12' },
    { at: CHOIR, text: 'Auf einmal sind da ganz viele Engel! Ehre sei Gott in der Höhe, und Friede auf der Erde!', source: 'Lukas 2,13–14' },
    { at: 15400, text: 'Die Engel sind fort. Die Hirten sagen: Kommt, wir gehen nach Bethlehem!', source: 'Lukas 2,15' },
    { at: TOWN, text: 'Schnell laufen sie los. Sie wollen das Kind sehen!', source: 'Lukas 2,16' },
    { at: 20200, text: 'Hier war David zu Hause. Jetzt wird hier der Sohn Davids geboren.', source: '1. Samuel 16,1 und Lukas 1,32' },
    { at: 23000, text: 'Der Prophet Micha hatte gesagt: Aus Bethlehem kommt der, der Israel führen wird.', source: 'Micha 5,1' },
    { at: 24900, text: 'Da sind sie! Maria, Josef und das Kind in der Krippe.', source: 'Lukas 2,16' },
  ],
  finds: [
    { name: 'Lamm', sprite: 'lamb', at: 1800, text: 'Ein Lamm! Auf den Feldern von Bethlehem hat schon David Schafe gehütet.', source: '1. Samuel 17,15' },
    { name: 'Windeln', sprite: 'swaddle', at: 5000, text: 'Windeln! Maria wickelt ihr Kind ein. In der Herberge war kein Platz für sie.', source: 'Lukas 2,7' },
    { name: 'Krippe', sprite: 'manger', at: 10500, text: 'Eine Krippe! Daraus fressen sonst die Tiere. Hier liegt der Retter der Welt.', source: 'Lukas 2,11–12' },
    { name: 'Lied', sprite: 'song', at: 14500, text: 'Ein Lied! Die Engel loben Gott. Bis heute singen wir ihre Worte an Weihnachten.', source: 'Lukas 2,13–14' },
    { name: 'Laterne', sprite: 'lantern', at: 19500, text: 'Eine Laterne! Jesus sagt später: Ich bin das Licht der Welt.', source: 'Johannes 8,12' },
    { name: 'Brot', sprite: 'bread', at: 24050, y: 8, text: 'Brot! Bethlehem heißt „Haus des Brotes“. Jesus sagt später: Ich bin das Brot des Lebens.', source: 'Johannes 6,35' },
  ],
  questions: [
    {
      text: 'Der Retter ist geboren! Wem lässt Gott das in dieser Nacht sagen?',
      answers: ['Dem Kaiser im Palast', 'Den Hirten auf dem Feld'], right: 1, parts: true,
      yes: { text: 'Richtig! Ein Engel sagt: Habt keine Angst! Heute ist euer Retter geboren.', source: 'Lukas 2,9–11' },
      no: 'Noch nicht ganz: Gott beginnt oft bei den Kleinen, so wie bei David. Wer ist heute Nacht noch wach?',
    },
    {
      text: 'In Bethlehem sind viele Leute. Woran erkennen die Hirten das richtige Kind?',
      answers: ['Es liegt in einer Krippe', 'Es trägt eine goldene Krone'], right: 0,
      yes: { text: 'Richtig! Der größte König kommt ganz klein und arm zu uns.', source: 'Lukas 2,12 und 2. Korinther 8,9' },
      no: 'Noch nicht ganz: Maria und Josef sind nicht im Palast. Was hat der Engel gesagt?',
    },
  ],
  rescue: [
    { text: 'In welcher Stadt wird Jesus geboren?', answers: ['In Rom', 'In Bethlehem'], right: 1, source: 'Lukas 2,4–7' },
    { text: 'Worin liegt das Kind?', answers: ['In einer Krippe', 'In einem goldenen Bett'], right: 0, source: 'Lukas 2,7' },
    { text: 'Wer erzählt den Hirten von Jesus?', answers: ['Ein Soldat', 'Ein Engel'], right: 1, source: 'Lukas 2,10' },
  ],
  goal: { text: 'Geschafft! Die Hirten loben Gott und erzählen allen, was sie gesehen haben.', source: 'Lukas 2,17–20' },
  treasure: [
    { text: 'Gott hält sein Wort: Der Sohn Davids ist da! Sein Reich hört niemals auf.', source: 'Lukas 1,32–33 und 2. Samuel 7,16' },
    { text: 'Er heißt Jesus. Das bedeutet: Gott rettet. Er rettet die Menschen von ihrer Schuld.', source: 'Matthäus 1,21' },
    { text: 'Das Kind aus der Krippe starb später für uns am Kreuz. Und es lebt! Der Retter ist auch für dich da.', source: 'Lukas 2,11 und 24,6–7' },
  ],
  treasureSprite: 'manger',
  forks: [{ at: 6500, up: true }, { at: 9100, up: false }, { at: 15800, up: true }, { at: 18250, up: false }],
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 24780, kind: 'catch', items: [{ skip: 'waterJar' }, { skip: 'lantern' }, { skip: 'basket' }, { skip: 'lamb' }, { skip: 'sackcloth' }, 'manger'],
    hint: { text: 'Wo ist das Kind? Tippe nur, wenn die Krippe im Ring ist!', source: 'Lukas 2,12' },
    miss: { text: 'Das ist nicht das Zeichen! Sucht das Kind in der Krippe.', source: 'Lukas 2,12' },
    done: { text: 'Gefunden! Alles ist so, wie der Engel gesagt hat.', source: 'Lukas 2,16.20' },
  }],
  tricks: [    { at: 2500, hint: 'Die Hirten passen nachts auf ihre Herde auf! Die Schafe hüpfen durcheinander.', source: 'Lukas 2,8', parts: [
      { t: 76, kind: 'sheep', hop: 0 }, { t: 112, kind: 'sheep', hop: 1 }, { t: 147, kind: 'boulder' }, { t: 184, kind: 'sheep', hop: 0 }, { t: 220, kind: 'sheep', hop: 1 }, { t: 255, kind: 'bush' }, { t: 292, kind: 'sheep', hop: 0 },
    ] },
    { at: 11050, hint: 'Gottes Glanz macht die Nacht hell! Jetzt siehst du Gräben und Dornen.', source: 'Lukas 2,9', parts: [
      { t: 76, pit: 15 }, { t: 116, kind: 'thorns' }, { t: 150, pit: 24 }, { t: 202, kind: 'boulder' }, { t: 236, kind: 'rock' }, { t: 271, pit: 20 },
    ] },
    { at: 20100, hint: 'Schnell durch Bethlehem! Die Hirten suchen das Kind.', source: 'Lukas 2,16', parts: [
      { t: 76, kind: 'jars' }, { t: 111, kind: 'cart', roll: 4 }, { t: 146, kind: 'banner' }, { t: 178, kind: 'jar' }, { t: 212, kind: 'boulder' }, { t: 248, kind: 'banner' }, { t: 283, kind: 'cart', roll: 5 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'stump', 'sheep'],
    ['rock', 'thorns', 'bush', 'stump', 'sheep'],
    ['jars', 'cart', 'boulder', 'bricks', 'banner'],
  ],
  extra: {
    at: [MANGER], title: 'Erzählt es allen!', length: 8800, from: 25500, back: true, hero: 'shepherd', item: 'song', obstacles: ['jar', 'boulder', 'rock'],
    sparks: [1000, 4900, 8000],
    story: [
      { at: 0, text: 'Die Hirten haben das Kind gesehen. Jetzt laufen sie zurück und erzählen es!', source: 'Lukas 2,17' },
      { at: 4200, text: 'Alle, die es hören, staunen.', source: 'Lukas 2,18' },
    ],
    tricks: [
      { at: 1900, hint: 'Zurück durch die Gassen! Unter den Tüchern nicht springen.', parts: [
        { t: 76, kind: 'jars' }, { t: 112, kind: 'banner' }, { t: 146, kind: 'cart', roll: 5 }, { t: 180, kind: 'boulder' }, { t: 216, kind: 'jar' },
      ] },
      { at: 5700, hint: 'Hinaus aufs Feld! Gräben und Schafe.', parts: [
        { t: 76, pit: 16 }, { t: 118, kind: 'sheep', hop: 0 }, { t: 152, pit: 22 }, { t: 202, kind: 'sheep', hop: 1 }, { t: 236, kind: 'boulder' },
      ] },
    ],
    done: { text: 'Die Hirten loben Gott für alles, was sie gehört und gesehen haben.', source: 'Lukas 2,20' },
  },
}
