import type { Chapter } from '../chapter.ts'
import { solomon } from './solomon.ts'

export const CITY = 4300
export const WIND = 8000
export const SERMON = 17000
export const BAPTISM = 26000

export const pentecost: Chapter = {
  number: 23,
  title: 'Pfingsten',
  scene: 'Petrus läuft vom Ölberg nach Jerusalem. Über den Jüngern erscheinen Flammen, und die fremden Zeichen in den Sprechblasen der Menschen werden lesbar',
  sections: [{ name: 'Warten', end: WIND }, { name: 'Wind und Feuer', end: SERMON }, { name: 'Alle Völker', end: BAPTISM }],
  intro: [
    { text: 'Vierzig Tage nach Ostern geht Jesus zurück zu seinem Vater. Eine Wolke nimmt ihn auf.', source: 'Apostelgeschichte 1,3.9' },
    { text: 'Vorher verspricht er: Der Heilige Geist wird zu euch kommen. Dann erzählt ihr überall von mir!', source: 'Apostelgeschichte 1,8' },
    { text: 'Du bist Petrus. Alle sollen in Jerusalem auf den Heiligen Geist warten.', source: 'Apostelgeschichte 1,4', action: 'Tippe, um deine Freunde zu rufen' },
    { text: 'Fremde Zeichen in Sprechblasen? Spring hinein, dann kann man sie lesen! Und finde das hier.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Die Jünger gehen vom Ölberg zurück nach Jerusalem.', source: 'Apostelgeschichte 1,12' },
    { at: 5700, text: 'Dort warten sie und beten, Männer und Frauen, alle zusammen.', source: 'Apostelgeschichte 1,14' },
    { at: WIND, text: 'Die Jünger reden auf einmal in Sprachen, die sie sonst nicht sprechen.', source: 'Apostelgeschichte 2,4' },
    { at: 9900, text: 'Menschen aus vielen Ländern laufen herbei. Jeder hört sie in seiner eigenen Sprache!', source: 'Apostelgeschichte 2,5–8' },
    { at: 13500, text: 'In Babel verstand keiner mehr den anderen. Jetzt hören alle dieselbe gute Nachricht.', source: '1. Mose 11,7 und Apostelgeschichte 2,11' },
    { at: 15700, text: 'Manche staunen. Andere lachen und sagen: Die haben zu viel Wein getrunken!', source: 'Apostelgeschichte 2,12–13' },
    { at: SERMON, text: 'Petrus ruft: Hört mir zu! Gott hat Jesus auferweckt. Wir haben es gesehen!', source: 'Apostelgeschichte 2,14.32' },
    { at: 20200, text: 'Das trifft die Leute ins Herz. Sie fragen: Was sollen wir tun?', source: 'Apostelgeschichte 2,37' },
    { at: 23000, text: 'Petrus sagt: Kehrt um und lasst euch taufen! Gott vergibt euch und schenkt euch seinen Geist.', source: 'Apostelgeschichte 2,38' },
    { at: 24900, text: 'An diesem Tag lassen sich etwa dreitausend Menschen taufen.', source: 'Apostelgeschichte 2,41' },
  ],
  finds: [
    { name: 'Wolke', sprite: 'smallCloud', at: 1800, text: 'Eine Wolke! Zwei Männer in Weiß sagen: Jesus kommt wieder, so wie er gegangen ist.', source: 'Apostelgeschichte 1,9–11' },
    { name: 'Lose', sprite: 'lots', at: 5000, text: 'Lose! Für Judas kommt Matthias dazu. Nun sind die Apostel wieder zwölf.', source: 'Apostelgeschichte 1,26' },
    { name: 'Flamme', sprite: 'flame', at: 10500, text: 'Eine Flamme! Mose sah Gottes Feuer im Dornbusch. Jetzt kommt es zu allen.', source: '2. Mose 3,2 und Apostelgeschichte 2,3' },
    { name: 'Erde', sprite: 'globe', at: 14500, text: 'Die Erde! Die Leute kommen aus Rom, Ägypten, Kreta, Arabien und noch mehr Ländern.', source: 'Apostelgeschichte 2,9–11' },
    { name: 'Rolle', sprite: 'scroll', at: 19500, text: 'Eine Schriftrolle! Joel schrieb lange vorher: Gott gießt seinen Geist über alle aus.', source: 'Joel 3,1 und Apostelgeschichte 2,16–17' },
    { name: 'Taube', sprite: 'whiteDove', at: 24050, y: 8, text: 'Eine Taube! So kam der Heilige Geist zu Jesus, als er getauft wurde.', source: 'Markus 1,10' },
  ],
  questions: [
    {
      text: 'Am Pfingsttag braust es plötzlich wie ein Sturm durchs Haus. Was sehen die Jünger?',
      answers: ['Einen Regenbogen', 'Flammen auf jedem von ihnen'], right: 1, parts: true,
      yes: { text: 'Richtig! Es sieht aus wie Feuer. Alle werden vom Heiligen Geist erfüllt.', source: 'Apostelgeschichte 2,2–4' },
      no: 'Noch nicht ganz: So etwas sah Mose schon einmal im Dornbusch. Was war das?',
    },
    {
      text: 'Früher hatte Petrus Angst und sagte: Ich kenne Jesus nicht! Und was tut er jetzt?',
      answers: ['Er versteckt sich', 'Er erzählt allen von Jesus'], right: 1,
      yes: { text: 'Richtig! Jesus hat ihm vergeben, und der Heilige Geist macht ihn mutig.', source: 'Johannes 21,15–17 und Apostelgeschichte 2,14' },
      no: 'Noch nicht ganz: Petrus ist nicht mehr allein. Wer hilft ihm jetzt?',
    },
  ],
  rescue: [
    { text: 'Was hören die Jünger plötzlich vom Himmel?', answers: ['Ein Lied', 'Ein Brausen wie von einem Sturm'], right: 1, source: 'Apostelgeschichte 2,2' },
    { text: 'Wer kommt für Judas zu den Aposteln dazu?', answers: ['Matthias', 'Mose'], right: 0, source: 'Apostelgeschichte 1,26' },
    { text: 'Wie viele Menschen lassen sich an diesem Tag taufen?', answers: ['Etwa zwölf', 'Etwa dreitausend'], right: 1, source: 'Apostelgeschichte 2,41' },
  ],
  goal: { text: 'Geschafft! Die neuen Christen halten zusammen, teilen alles und loben Gott.', source: 'Apostelgeschichte 2,42–47' },
  treasure: [
    { text: 'In Babel wollten die Menschen zu Gott hinauf. An Pfingsten kommt Gott zu den Menschen.', source: '1. Mose 11,4 und Apostelgeschichte 2,4' },
    { text: 'Am Sinai schrieb Gott seine Gebote auf Stein. Im neuen Bund schreibt er sie in unser Herz.', source: 'Jeremia 31,33 und 2. Korinther 3,3' },
    { text: 'Jesus starb am Kreuz für uns, und er lebt. Er schenkt seinen Geist jedem, der ihm vertraut.', source: 'Apostelgeschichte 2,33.38–39' },
  ],
  treasureSprite: 'flame',
  words: [
    { at: 8950, text: 'Jesus' }, { at: 9550, text: 'lebt!' }, { at: 15550, text: 'Er ist' }, { at: 16150, text: 'der Herr' },
    { at: 17950, text: 'für euch,' }, { at: 18550, text: 'für eure' }, { at: 20150, text: 'Kinder,' }, { at: 25100, text: 'für alle!' },
  ],
  sparkName: 'Worte',
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 17000, kind: 'hold', sprite: 'song',
    hint: { text: 'Petrus redet laut, damit alle ihn hören! Halte und lass los, damit die Stimme im goldenen Bereich bleibt.', source: 'Apostelgeschichte 2,14' },
    miss: { text: 'Zu leise oder zu laut! Alle sollen es verstehen.', source: 'Apostelgeschichte 2,14' },
    done: { text: 'Alle haben es gehört: Jesus lebt! Er ist der Herr.', source: 'Apostelgeschichte 2,32.36' },
  }],
  tricks: [    { at: 2500, hint: 'Zum Fest kommen Menschen aus allen Völkern in die Stadt!', source: 'Apostelgeschichte 2,1.5', parts: [
      { t: 76, kind: 'cart', roll: 3 }, { t: 112, kind: 'sheep', hop: 0 }, { t: 147, kind: 'jars' }, { t: 184, kind: 'sheep', hop: 1 }, { t: 219, kind: 'boulder' }, { t: 255, kind: 'cart', roll: 5 }, { t: 290, kind: 'jars' },
    ] },
    { at: 5850, hint: 'Jerusalem ist voll! Schafe hüpfen, Karren rollen.', source: 'Apostelgeschichte 2,5', parts: [
      { t: 76, kind: 'sheep', hop: 1 }, { t: 110, kind: 'cart', roll: 5 }, { t: 145, kind: 'boulder' }, { t: 180, kind: 'sheep', hop: 0 }, { t: 216, kind: 'cart', roll: 2 },
    ] },
    { at: 11050, hint: 'Ein Brausen wie ein gewaltiger Sturm! Unter den Tüchern nicht springen.', source: 'Apostelgeschichte 2,2', parts: [
      { t: 76, kind: 'tumbleweed', roll: 5 }, { t: 112, kind: 'banner' }, { t: 145, kind: 'barrel', roll: 2 }, { t: 181, kind: 'whiteDove', hop: 1 }, { t: 217, kind: 'tumbleweed', roll: 6 }, { t: 252, kind: 'boulder' }, { t: 288, kind: 'whiteDove', hop: 0 },
    ] },
    { at: 20600, hint: 'Wer glaubt, lässt sich taufen! Über die Stufen der Wasserbecken.', source: 'Apostelgeschichte 2,41', parts: [
      { t: 80, pit: 134 }, { t: 93, step: 18, y: 112 }, { t: 127, step: 18, y: 78 }, { t: 161, step: 18, y: 46 }, { t: 197, step: 18, y: 88 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'stump', 'boulder', 'sheep', 'cart'],
    ['jars', 'cart', 'bricks', 'tumbleweed', 'banner'],
    ['jars', 'cart', 'boulder', 'bricks', 'sheep'],
  ],
  extra: {
    at: [BAPTISM], title: 'Er kann springen!', length: 7600, land: solomon, from: -4000, hero: 'mason', partner: 'man', obstacles: ['jar', 'rock', 'jars'],
    story: [
      { at: 0, text: 'Ein Mann konnte nie laufen. Petrus sagt: Im Namen von Jesus, steh auf!', source: 'Apostelgeschichte 3,2.6' },
      { at: 1500, text: 'Er springt vor Freude, immer kurz nach dir. Spring darum etwas früher!', source: 'Apostelgeschichte 3,8' },
      { at: 5000, text: 'Er geht mit in den Tempel und lobt Gott.', source: 'Apostelgeschichte 3,8' },
    ],
    done: { text: 'Alle staunen. Petrus sagt: Jesus hat diesen Mann gesund gemacht!', source: 'Apostelgeschichte 3,10.16' },
  },
}
