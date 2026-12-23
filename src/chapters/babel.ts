import type { Chapter } from '../chapter.ts'

export const TOWN = 8000
export const TOWER = 17000
export const FAR_END = 26000

export const babel: Chapter = {
  number: 4,
  title: 'Babel',
  scene: 'Zwei Bauarbeiter laufen nach rechts an einem Turm vorbei, der immer höher wird',
  sections: [{ name: 'Ziegel', end: TOWN }, { name: 'Turm', end: TOWER }, { name: 'In alle Welt', end: FAR_END }],
  intro: [
    { text: 'Nach der Flut gibt es wieder viele Menschen. Alle sprechen dieselbe Sprache.', source: '1. Mose 11,1' },
    { text: 'In einer großen Ebene wollen sie eine Stadt bauen und einen Turm, der bis an den Himmel reicht.', source: '1. Mose 11,2–4' },
    { text: 'Du arbeitest auf der Baustelle mit. Staple die ersten Ziegel!', source: '1. Mose 11,3', action: 'Tippe zum Stapeln' },
    { text: 'Lauf los, sieh dir alles genau an und finde diese sechs Dinge!', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Aus Lehm werden harte Ziegel gebrannt. Erdharz klebt sie zusammen.', source: '1. Mose 11,3' },
    { at: TOWN, text: 'Der Turm wächst und wächst. Alle wollen damit berühmt werden.', source: '1. Mose 11,4' },
    { at: 15600, text: 'Gott sieht genau, was die Menschen vorhaben.', source: '1. Mose 11,5–6' },
    { at: TOWER, text: 'Alle rufen durcheinander, aber keiner versteht ein Wort!', source: '1. Mose 11,7' },
    { at: 21900, text: 'Die Menschen ziehen fort, in alle Länder der Erde.', source: '1. Mose 11,8' },
    { at: 24300, text: 'Die Stadt heißt jetzt Babel. Aber Gott vergisst die Menschen nicht.', source: '1. Mose 11,9' },
  ],
  finds: [
    { name: 'Ziegel', sprite: 'brick', at: 1800, text: 'Ein Ziegel! Die Leute nehmen gebrannte Ziegel statt Steine.', source: '1. Mose 11,3' },
    { name: 'Erdharz', sprite: 'pitch', at: 5000, text: 'Ein Topf Erdharz! Das ist zäh und schwarz und hält die Ziegel fest.', source: '1. Mose 11,3' },
    { name: 'Tafel', sprite: 'tablet', at: 10500, text: 'Eine Schreibtafel! „Wir wollen uns einen Namen machen“, sagen die Leute.', source: '1. Mose 11,4' },
    { name: 'Wolke', sprite: 'cloud', at: 14200, text: 'Eine Wolke! Gott muss erst herabkommen, um den Turm zu sehen. So klein ist er für ihn.', source: '1. Mose 11,5' },
    { name: 'Bündel', sprite: 'bundle', at: 19400, text: 'Ein Reisebündel! Jetzt brechen viele auf und suchen ein neues Zuhause.', source: '1. Mose 11,8' },
    { name: 'Erde', sprite: 'globe', at: 23300, text: 'Die ganze Erde! Dort sollten die Menschen wohnen, nicht nur an einem Ort.', source: '1. Mose 9,1 und 11,9' },
  ],
  questions: [
    {
      text: 'Alle wollen mit dem Turm berühmt werden. Was wäre besser?',
      answers: ['Noch höher bauen', 'Fragen, was Gott will'], right: 1,
      yes: { text: 'Richtig! Gott hatte gesagt: Breitet euch aus auf der ganzen Erde. Daran denkt hier keiner.', source: '1. Mose 9,1 und 11,4' },
      no: 'Noch nicht ganz: Ein hoher Turm macht niemanden wirklich groß. Wen haben die Leute vergessen?',
    },
    {
      text: 'Gott will den stolzen Plan stoppen. Was tut er?',
      answers: ['Er wirft den Turm um', 'Er verwirrt ihre Sprache'], right: 1, parts: true,
      yes: { text: 'Richtig! Keiner versteht mehr den anderen, und sie müssen aufhören zu bauen.', source: '1. Mose 11,7–8' },
      no: 'Noch nicht ganz: Vom Umwerfen steht hier nichts in der Bibel. Hör einmal genau hin, was die Leute sagen!',
    },
  ],
  rescue: [
    { text: 'Woraus bauen die Menschen den Turm?', answers: ['Aus Holz', 'Aus Ziegeln'], right: 1, source: '1. Mose 11,3' },
    { text: 'Bis wohin soll der Turm reichen?', answers: ['Bis an den Himmel', 'Bis zum Meer'], right: 0, source: '1. Mose 11,4' },
    { text: 'Wie heißt die Stadt am Ende?', answers: ['Bethlehem', 'Babel'], right: 1, source: '1. Mose 11,9' },
  ],
  goal: { text: 'Geschafft! Der Turm wird nie fertig. Aber Gott hat schon einen Plan, der allen Völkern Gutes bringt.', source: '1. Mose 11,8 und 12,3' },
  treasure: [
    { text: 'Die Menschen wollten sich selbst groß machen und bis an den Himmel kommen. Das ging schief.', source: '1. Mose 11,4–8' },
    { text: 'Jesus machte es umgekehrt: Er kam vom Himmel zu uns herunter und machte sich klein.', source: 'Philipper 2,6–8' },
    { text: 'Jesus starb am Kreuz und lebt. An Pfingsten schenkt er den Heiligen Geist, und alle hören in ihrer Sprache von Gott.', source: 'Apostelgeschichte 2,4–11 und 2,32–33' },
  ],
  treasureSprite: 'flame',
  garbleFrom: TOWER,
  deeds: [{
    at: 11180, kind: 'catch', items: ['brick', 'brick', 'brick', 'pitch', 'brick', 'pitch'],
    hint: { text: 'Bau mit! Tippe, wenn ein Ziegel oder ein Eimer Erdharz im Ring ist.', source: '1. Mose 11,3–4' },
    miss: { text: 'Daneben! Warte, bis er im Ring ist.', source: '1. Mose 11,3' },
    done: { text: 'Stein auf Stein. Der Turm wird immer höher.', source: '1. Mose 11,4' },
  }],
  tricks: [    { at: 2900, hint: 'Auf, wir bauen einen Turm! Unter den Leitern nicht springen.', source: '1. Mose 11,4', parts: [
      { t: 76, kind: 'ladder' }, { t: 114, kind: 'bricks' }, { t: 150, kind: 'ladder' }, { t: 188, kind: 'bricks' },
    ] },
    { at: 5850, hint: 'Ziegel brennen! Volle Karren kommen vom Ofen.', source: '1. Mose 11,3', parts: [
      { t: 76, kind: 'cart', roll: 2 }, { t: 112, kind: 'bricks' }, { t: 148, kind: 'ladder' }, { t: 182, kind: 'cart', roll: 5 }, { t: 218, kind: 'planks' },
    ] },
    { at: 8550, hint: 'Ziegel statt Steine, Erdharz statt Mörtel! Lauf unter den hohen Eimern durch.', source: '1. Mose 11,3', parts: [
      { t: 76, kind: 'bricks' }, { t: 112, kind: 'bucket', hop: 1 }, { t: 147, kind: 'bricks' }, { t: 183, kind: 'bucket', hop: 0 },
    ] },
    { at: 11700, hint: 'Bis an den Himmel soll er reichen! Über tiefe Eimer springen, unter hohen durch.', source: '1. Mose 11,4', parts: [
      { t: 76, kind: 'bucket', hop: 0 }, { t: 114, kind: 'bucket', hop: 1 }, { t: 150, pit: 20 }, { t: 202, kind: 'bucket', hop: 0 },
    ] },
    { at: 20600, hint: 'Keiner versteht mehr den anderen! Die Karren fahren durcheinander.', source: '1. Mose 11,7', parts: [
      { t: 76, kind: 'cart', roll: 3 }, { t: 118, kind: 'jars' }, { t: 160, kind: 'cart', roll: 6 }, { t: 198, pit: 24 },
    ] },
    { at: 23750, hint: 'Gott zerstreut die Menschen in alle Länder! Alle brechen auf.', source: '1. Mose 11,8', parts: [
      { t: 76, kind: 'cart', roll: 6 }, { t: 110, kind: 'rock' }, { t: 144, pit: 22 }, { t: 192, kind: 'jars' },
    ] },
  ],
  obstacles: [
    ['bricks', 'jars', 'bucket', 'planks'],
    ['bricks', 'bucket', 'planks', 'ladder'],
    ['jars', 'rock', 'bush', 'boulder', 'cart'],
  ],
  extra: {
    at: [15100], title: 'Drei Stockwerke', length: 8000, from: 8600, obstacles: ['bricks', 'planks'],
    story: [{ at: 0, text: 'Der Turm soll bis an den Himmel reichen. Hinauf, Stockwerk für Stockwerk!', source: '1. Mose 11,4' }],
    tricks: [
      { at: 1000, hint: 'Das erste Stockwerk! Zwei Stufen, dann weit hinunter.', parts: [
        { t: 80, pit: 96 }, { t: 93, step: 22, y: 106 }, { t: 134, step: 20, y: 74 }, { t: 222, kind: 'bricks' },
      ] },
      { at: 3400, hint: 'Das zweite Stockwerk! Drei Stufen, jede höher als die letzte.', parts: [
        { t: 80, pit: 136 }, { t: 92, step: 24, y: 106 }, { t: 136, step: 24, y: 70 }, { t: 180, step: 24, y: 34 },
      ] },
      { at: 5700, hint: 'Das dritte Stockwerk! Die Stufen sind schmal. Hinauf und wieder hinunter.', parts: [
        { t: 78, pit: 162 }, { t: 92, step: 16, y: 122 }, { t: 130, step: 16, y: 88 }, { t: 168, step: 16, y: 62 }, { t: 208, step: 14, y: 118 },
      ] },
    ],
    done: { text: 'So hoch! Und doch steigt Gott erst herab, um den Turm zu sehen.', source: '1. Mose 11,5' },
  },
}
