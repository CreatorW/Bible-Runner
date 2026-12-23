import type { Chapter } from '../chapter.ts'
import { easter } from './easter.ts'

export const RIDE = 6000
export const TEMPLE = 8000
export const EVENING = 17000
export const ROOM = 24850
export const SUPPER = 26000

export const jerusalem: Chapter = {
  number: 20,
  title: 'Jerusalem',
  scene: 'Johannes läuft nach rechts vom Ölberg durch den Tempelhof und die abendlichen Gassen bis in den Saal, in dem Jesus das Abendmahl feiert',
  sections: [{ name: 'Einzug', end: TEMPLE }, { name: 'Tempel', end: EVENING }, { name: 'Abendmahl', end: SUPPER }],
  intro: [
    { text: 'Jesus geht nach Jerusalem. Er weiß, was dort geschehen wird, und er geht trotzdem.', source: 'Lukas 18,31–33' },
    { text: 'Auf einem jungen Esel reitet er vom Ölberg hinunter. Viele freuen sich und loben Gott.', source: 'Lukas 19,35–37' },
    { text: 'Du bist Johannes, ein Jünger. Die Leute legen ihre Mäntel für Jesus auf den Weg.', source: 'Lukas 19,36', action: 'Tippe, um Mäntel hinzulegen' },
    { text: 'Erst ist alles laut und schnell, dann wird es immer stiller. Finde diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Alle rufen: Gelobt sei der König, der im Namen des Herrn kommt!', source: 'Lukas 19,38' },
    { at: 5900, text: 'Als Jesus die Stadt sieht, weint er. Sie erkennt nicht, dass Gott zu ihr kommt.', source: 'Lukas 19,41–44' },
    { at: TEMPLE, text: 'Jesus geht in den Tempel. Dort wird laut gekauft und verkauft.', source: 'Lukas 19,45 und Markus 11,15' },
    { at: 9900, text: 'Jesus treibt die Händler hinaus: Mein Haus soll ein Haus zum Beten sein!', source: 'Lukas 19,45–46' },
    { at: 13500, text: 'Jeden Tag lehrt Jesus im Tempel, und das Volk hört ihm gern zu.', source: 'Lukas 19,47–48' },
    { at: 15600, text: 'Aber die Mächtigen wollen Jesus töten. Und Judas, einer seiner Jünger, verrät ihn für Geld.', source: 'Lukas 22,2–6' },
    { at: EVENING, text: 'Petrus und Johannes gehen los. Folge dem Mann mit dem Wasserkrug!', source: 'Lukas 22,8–13' },
    { at: 18900, text: 'Beim Passafest denkt Israel daran, wie Gott es aus Ägypten befreit hat.', source: '2. Mose 12,14 und Lukas 22,7' },
    { at: 23000, text: 'Der Hausherr zeigt ihnen oben im Haus einen großen Raum.', source: 'Lukas 22,12' },
    { at: 24500, text: 'Als es so weit ist, setzt sich Jesus mit seinen Freunden an den Tisch.', source: 'Lukas 22,14' },
    { at: 25150, text: 'Jesus dankt, bricht das Brot und sagt: Das ist mein Leib, für euch gegeben.', source: 'Lukas 22,19' },
  ],
  finds: [
    { name: 'Palmzweig', sprite: 'palmBranch', at: 1700, text: 'Ein Palmzweig! Damit laufen die Leute Jesus entgegen und jubeln.', source: 'Johannes 12,13' },
    { name: 'Mantel', sprite: 'cloak', at: 5250, text: 'Ein Mantel! Wie ein Teppich für einen König liegt er auf dem Weg.', source: 'Lukas 19,36' },
    { name: 'Taube', sprite: 'whiteDove', at: 10500, text: 'Eine Taube! Arme Menschen kaufen sie im Tempel für ihr Opfer.', source: 'Markus 11,15 und 3. Mose 5,7' },
    { name: 'Münzen', sprite: 'coins', at: 14500, text: 'Zwei kleine Münzen! Eine arme Witwe gibt alles, was sie hat. Jesus sieht das.', source: 'Lukas 21,1–4' },
    { name: 'Krug', sprite: 'waterJar', at: 19500, text: 'Ein Wasserkrug! Alles ist genau so, wie Jesus es vorher gesagt hat.', source: 'Lukas 22,10–13' },
    { name: 'Kelch', sprite: 'wineCup', at: 24050, y: 8, text: 'Ein Kelch! Jesus sagt: Das ist der neue Bund in meinem Blut, für euch vergossen.', source: 'Lukas 22,20' },
  ],
  questions: [
    {
      text: 'Könige reiten oft auf starken Pferden. Warum kommt Jesus auf einem Esel?',
      answers: ['Er kommt und bringt Frieden', 'Er findet kein Pferd'], right: 0,
      yes: { text: 'Richtig! Gott hatte es versprochen: Dein König kommt zu dir, demütig, auf einem Esel.', source: 'Sacharja 9,9–10' },
      no: 'Noch nicht ganz: Jesus hat den Esel selbst holen lassen. Was für ein König will er sein?',
    },
    {
      text: 'Petrus und Johannes sollen das Passamahl vorbereiten. Wie finden sie das Haus?',
      answers: ['Sie fragen bei den Wachen', 'Ein Mann mit Krug zeigt es'], right: 1,
      yes: { text: 'Richtig! Jesus sagt: Ein Mann mit einem Wasserkrug kommt euch entgegen. Geht ihm nach!', source: 'Lukas 22,8–10' },
      no: 'Noch nicht ganz: Jesus weiß schon, wen sie in der Stadt treffen. Was trägt er wohl?',
    },
  ],
  rescue: [
    { text: 'Worauf reitet Jesus in die Stadt?', answers: ['Auf einem Kamel', 'Auf einem Esel'], right: 1, source: 'Matthäus 21,7' },
    { text: 'Was gibt die arme Witwe?', answers: ['Zwei kleine Münzen', 'Einen Beutel Gold'], right: 0, source: 'Lukas 21,2' },
    { text: 'Wer verrät Jesus für Geld?', answers: ['Johannes', 'Judas'], right: 1, source: 'Lukas 22,3–5' },
  ],
  goal: { text: 'Geschafft! Du bist mit am Tisch. Jesus sagt: Tut das, um an mich zu denken.', source: 'Lukas 22,19' },
  treasure: [
    { text: 'Noah, Abraham, Sinai, David: Immer wieder schloss Gott einen Bund. Und er versprach einen neuen.', source: 'Jeremia 31,31' },
    { text: 'Beim ersten Passa starb ein Lamm, und Israel war geschützt. Jetzt ist Jesus das Lamm.', source: '2. Mose 12,13 und 1. Korinther 5,7' },
    { text: 'Im neuen Bund sagt Gott: Ich vergebe euch. Dafür gab Jesus am Kreuz sein Leben, auch für dich.', source: 'Jeremia 31,34 und Matthäus 26,28' },
  ],
  treasureSprite: 'wineCup',
  pace: [{ at: 0, speed: 8 }, { at: 20000, speed: 6 }, { at: 24300, speed: 6 }, { at: 25000, speed: 3 }],
  forks: [{ at: 18250, up: true, kind: 'jar' }, { at: 20030, up: false, kind: 'jar' }, { at: 22450, up: true, kind: 'jar' }],
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 2380, kind: 'catch', items: ['cloak', 'palmBranch', 'cloak', 'cloak', 'palmBranch'],
    hint: { text: 'Jesus kommt! Tippe, wenn Mantel oder Zweig im Ring ist, und leg ihn auf den Weg.', source: 'Markus 11,8' },
    miss: { text: 'Daneben! Gleich kommt er noch einmal.', source: 'Markus 11,8' },
    done: { text: 'Der ganze Weg ist geschmückt für den König!', source: 'Markus 11,8–10' },
  }],
  tricks: [    { at: 2900, hint: 'Den Ölberg hinunter! Alle jubeln, und Steine rollen mit.', source: 'Lukas 19,37', parts: [
      { t: 76, kind: 'rockfall', roll: 3 }, { t: 111, pit: 20 }, { t: 160, kind: 'rockfall', roll: 6 }, { t: 194, kind: 'stump' }, { t: 226, kind: 'boulder' },
    ] },
    { at: 5850, hint: 'Sie legen grüne Zweige und Mäntel auf den Weg!', source: 'Markus 11,8', parts: [
      { t: 76, kind: 'stump' }, { t: 111, kind: 'bush' }, { t: 146, kind: 'boulder' }, { t: 182, kind: 'rockfall', roll: 4 }, { t: 217, kind: 'bush' },
    ] },
    { at: 8550, hint: 'Tauben, Tische und Tiere im Tempelhof! Drüber oder drunter durch?', source: 'Johannes 2,14 und Markus 11,15', parts: [
      { t: 76, kind: 'whiteDove', hop: 1 }, { t: 110, kind: 'stall' }, { t: 146, kind: 'whiteDove', hop: 0 }, { t: 181, kind: 'sheep', roll: 5 },
    ] },
    { at: 11700, hint: 'Jesus stößt die Tische um! Tauben fliegen, Schafe rennen davon.', source: 'Markus 11,15', parts: [
      { t: 76, kind: 'stall' }, { t: 112, kind: 'whiteDove', hop: 1 }, { t: 146, kind: 'sheep', roll: 4 }, { t: 183, kind: 'whiteDove', hop: 0 }, { t: 219, kind: 'stall' },
    ] },
    { at: 14950, hint: 'Schon früh am Morgen kommen alle zu Jesus in den Tempel!', source: 'Lukas 21,38', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'cart', roll: 3 }, { t: 148, kind: 'jars' }, { t: 184, kind: 'cart', roll: 1 },
    ] },
    { at: 20600, hint: 'Dem Mann mit dem Krug nach, über die Treppen!', source: 'Lukas 22,10', parts: [
      { t: 80, pit: 100 }, { t: 93, step: 24, y: 108 }, { t: 136, step: 22, y: 74 }, { t: 224, kind: 'cart' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'stump', 'boulder', 'rockfall'],
    ['stall', 'jars', 'sheep', 'cart'],
    ['jar', 'jars', 'bricks', 'cart', 'banner'],
  ],
  extra: {
    at: [SUPPER], title: 'Nachts im Garten', length: 9000, land: easter, from: -9800, hero: 'john', night: 0, item: 'lamp', obstacles: ['rock', 'bush', 'stump'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Sie gehen in den Garten Gethsemane. Sammle Lampen, dann bleibt es hell.', source: 'Matthäus 26,30.36' },
      { at: 2600, text: 'Jesus betet: Vater, nicht mein Wille soll geschehen, sondern deiner!', source: 'Lukas 22,42' },
      { at: 4900, text: 'Die Jünger sollen wach bleiben und beten. Aber sie schlafen ein.', source: 'Lukas 22,40.45' },
      { at: 6900, text: 'Bewaffnete Männer nehmen Jesus gefangen. Da fliehen alle Jünger.', source: 'Matthäus 26,47–56' },
    ],
    done: { text: 'Jesus wehrt sich nicht. Er weiß: So haben es die Propheten vorausgesagt.', source: 'Matthäus 26,52–56' },
  },
}
