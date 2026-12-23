import type { Chapter } from '../chapter.ts'
import { david } from './david.ts'

export const WALL = 6300
export const BUILD = 8000
export const FINISHED = 18850
export const FEAST = 26000

export const nehemiah: Chapter = {
  number: 17,
  title: 'Nehemia',
  scene: 'Nehemia läuft nach rechts, von Persien nach Jerusalem und dort oben auf der Mauer, deren Lücken sich mit gesammelten Steinen schließen',
  sections: [{ name: 'Heimkehr', end: BUILD }, { name: 'Mauerbau', end: 17000 }, { name: 'Das Fest', end: FEAST }],
  intro: [
    { text: 'Gott hält sein Wort: König Kyrus lässt das Volk nach Hause. Der Tempel wird neu gebaut!', source: 'Esra 1,1–3; 6,14–15' },
    { text: 'Aber Jerusalems Mauer ist noch kaputt. Nehemia hört davon, weint und betet.', source: 'Nehemia 1,3–4' },
    { text: 'Er lebt in Persien und bringt dem König den Wein. Der König fragt: Warum bist du so traurig?', source: 'Nehemia 1,11–2,3', action: 'Tippe, um den Becher zu füllen' },
    { text: 'Sammle Steine! Sie schließen die Lücken in der Mauer. Finde auch diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Der König sagt Ja! Nehemia darf nach Jerusalem und die Mauer bauen.', source: 'Nehemia 2,4–8' },
    { at: 5700, text: 'Nachts sieht sich Nehemia heimlich die kaputte Mauer an.', source: 'Nehemia 2,11–15' },
    { at: BUILD, text: 'Nehemia ruft: Kommt, wir bauen! Und alle packen mit an.', source: 'Nehemia 2,17–18' },
    { at: 9900, text: 'Die Feinde lachen: Wenn da ein Fuchs draufspringt, fällt die Mauer um!', source: 'Nehemia 3,33–35' },
    { at: 13600, text: 'Dann wollen sie angreifen. Nehemia sagt: Habt keine Angst! Denkt an Gott, er ist stark.', source: 'Nehemia 4,1–8' },
    { at: 15300, text: 'Sie bauen weiter: mit der einen Hand am Stein, in der anderen die Waffe.', source: 'Nehemia 4,11' },
    { at: 17000, text: 'Nehemia sagt: Ich habe eine große Arbeit zu tun. Ich kann nicht kommen!', source: 'Nehemia 6,3' },
    { at: FINISHED, text: 'Nach nur 52 Tagen ist die Mauer fertig! Alle merken: Das kam von Gott.', source: 'Nehemia 6,15–16' },
    { at: 20200, text: 'Esra liest aus Gottes Wort vor, von früh bis mittags. Alle hören zu.', source: 'Nehemia 8,1–3' },
    { at: 23000, text: 'Viele weinen. Aber sie hören: Seid nicht traurig! Die Freude an Gott macht euch stark.', source: 'Nehemia 8,9–10' },
    { at: 24900, text: 'Sie danken Gott oben auf der Mauer. Und sie warten auf den König, den er versprochen hat.', source: 'Nehemia 12,31.43 und Sacharja 9,9' },
  ],
  finds: [
    { name: 'Brief', sprite: 'letter', at: 1800, text: 'Ein Brief vom König! Damit lassen alle Nehemia durch ihr Land reisen.', source: 'Nehemia 2,7–9' },
    { name: 'Holz', sprite: 'wood', at: 5000, text: 'Balken! Der König schenkt Nehemia Holz für die Stadttore.', source: 'Nehemia 2,8' },
    { name: 'Fuchs', sprite: 'fox', at: 10500, text: 'Ein Fuchs! Tobija hat nur gespottet. Die Mauer hält.', source: 'Nehemia 3,35.38' },
    { name: 'Horn', sprite: 'horn', at: 14500, text: 'Ein Horn! Wenn es ertönt, laufen alle hin und helfen. Und Gott kämpft für sie.', source: 'Nehemia 4,12–14' },
    { name: 'Tor', sprite: 'gate', at: 19500, text: 'Ein Tor! Zum Schluss setzt Nehemia die Türen ein.', source: 'Nehemia 7,1' },
    { name: 'Harfe', sprite: 'harp', at: 24050, y: 8, text: 'Eine Harfe! Zwei Chöre ziehen singend über die Mauer. Man hört die Freude weit und breit.', source: 'Nehemia 12,27–43' },
  ],
  questions: [
    {
      text: 'Die Mauer ist riesig, und überall liegen Trümmer. Wie schafft Nehemia das?',
      answers: ['Er macht alles allein', 'Jeder baut ein Stück'], right: 1,
      yes: { text: 'Richtig! Familien, Priester und Goldschmiede: Jeder baut ein Stück, viele direkt vor ihrem Haus.', source: 'Nehemia 3,1–32' },
      no: 'Noch nicht ganz: Für einen allein ist die Mauer viel zu lang. Wer könnte helfen?',
    },
    {
      text: 'Die Feinde rufen: Komm zu uns, wir wollen nur reden! Was macht Nehemia?',
      answers: ['Er baut weiter', 'Er geht gleich hin'], right: 0,
      yes: { text: 'Richtig! Viermal fragen sie, viermal sagt er Nein. Sie wollten ihm etwas antun.', source: 'Nehemia 6,1–4' },
      no: 'Noch nicht ganz: Erst haben sie gelacht, dann gedroht. Meinen sie es jetzt wirklich gut?',
    },
  ],
  rescue: [
    { text: 'Was will Nehemia in Jerusalem bauen?', answers: ['Die Stadtmauer', 'Einen Turm'], right: 0, source: 'Nehemia 2,17' },
    { text: 'Nach wie vielen Tagen ist die Mauer fertig?', answers: ['Nach 7 Tagen', 'Nach 52 Tagen'], right: 1, source: 'Nehemia 6,15' },
    { text: 'Wer liest dem Volk aus Gottes Wort vor?', answers: ['Esra', 'Goliat'], right: 0, source: 'Nehemia 8,1–3' },
  ],
  goal: { text: 'Geschafft! Die Mauer steht, weil Gott geholfen hat und alle mitgebaut haben.', source: 'Nehemia 6,15–16' },
  treasure: [
    { text: 'Die Mauer war heil. Aber später vergaßen viele Gott wieder. Auch Herzen müssen heil werden.', source: 'Nehemia 13,15–18' },
    { text: 'Sacharja sagt: Freu dich, Jerusalem! Dein König kommt auf einem Esel. Genau so kam Jesus.', source: 'Sacharja 9,9 und Matthäus 21,1–9' },
    { text: 'Jesus starb am Kreuz, draußen vor dem Tor. Er lebt und baut weiter: Du darfst ein lebendiger Stein sein!', source: 'Hebräer 13,12 und 1. Petrus 2,4–5' },
  ],
  treasureSprite: 'crown',
  sparks: [6050, 9000, 15550, 18100],
  sparkName: 'Steine',
  gaps: [6900, 9750, 16250, FINISHED],
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 14980, kind: 'guard', sprite: 'brick', danger: 'midianB',
    hint: { text: 'Tippe, um zu bauen. Kommen die Feinde, halte gedrückt: Waffe in die Hand!', source: 'Nehemia 4,10–12' },
    miss: { text: 'Vorsicht, die Feinde! Halte gedrückt, solange sie da sind.', source: 'Nehemia 4,11' },
    done: { text: 'Kein Angriff! Und die Mauer wächst.', source: 'Nehemia 4,9' },
  }],
  tricks: [    { at: 2500, hint: 'Jerusalems Mauer liegt in Trümmern! Mal liegen sie eng, mal weit.', source: 'Nehemia 1,3', parts: [
      { t: 76, kind: 'bricks' }, { t: 110, kind: 'boulder' }, { t: 146, kind: 'rockfall', roll: 4 }, { t: 180, pit: 18 }, { t: 226, kind: 'boulder' }, { t: 262, kind: 'rockfall', roll: 2 }, { t: 298, kind: 'bricks' },
    ] },
    { at: 11050, hint: 'Alle arbeiten mit ganzem Herzen! Eimer am Seil, unter Leitern nur laufen.', source: 'Nehemia 3,38', parts: [
      { t: 76, kind: 'planks' }, { t: 113, kind: 'bucket', hop: 0 }, { t: 147, kind: 'ladder' }, { t: 180, kind: 'bucket', hop: 1 }, { t: 214, kind: 'planks' }, { t: 250, kind: 'ladder' }, { t: 284, kind: 'bricks' },
    ] },
    { at: 20100, hint: 'Zwei Chöre ziehen über die Mauer! Von Turm zu Turm, spring im Takt.', source: 'Nehemia 12,31.38', parts: [
      { t: 78, pit: 192 }, { t: 91, step: 17, y: 114 }, { t: 125, step: 17, y: 80 }, { t: 159, step: 17, y: 114 }, { t: 193, step: 17, y: 80 }, { t: 228, step: 26, y: 112 }, { t: 306, kind: 'boulder' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'cart', 'rockfall'],
    ['bricks', 'planks', 'bucket', 'ladder'],
    ['jars', 'bricks', 'boulder', 'banner'],
  ],
  extra: {
    at: [5550], title: 'Heimlich bei Nacht', length: 9000, land: david, from: 27500, hero: 'nehemiah', crew: ['man', 'builder'], night: 0.55, item: 'lamp', obstacles: ['bricks', 'boulder', 'rock'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Nachts geht Nehemia heimlich los. Sammle Lampen, dann bleibt es hell!', source: 'Nehemia 2,12' },
      { at: 3500, text: 'Die Mauer ist zerrissen, und die Tore sind verbrannt.', source: 'Nehemia 2,13' },
      { at: 6300, text: 'An einer Stelle kommt nicht einmal sein Reittier durch.', source: 'Nehemia 2,14' },
    ],
    done: { text: 'Noch weiß niemand davon. Bald sagt Nehemia: Kommt, wir bauen die Mauer auf!', source: 'Nehemia 2,16–17' },
  },
}
