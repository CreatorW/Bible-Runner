import type { Chapter } from '../chapter.ts'

export const HEALING = 5900
export const ABOARD = 8000
export const CALM = 17000
/** Das Boot legt erst nach dem Sturm an. Hindernisse kommen hier frühestens ab 17800. */
export const ASHORE = 17620
export const MEADOW = 24500
export const FULL = 26000

export const ministry: Chapter = {
  number: 19,
  title: 'Wirken',
  scene: 'Andreas läuft nach rechts am See entlang, fährt im Boot durch den Sturm und teilt auf einer Wiese Brot aus',
  sections: [{ name: 'Am See', end: ABOARD }, { name: 'Sturm', end: CALM }, { name: 'Brot für alle', end: FULL }],
  intro: [
    { text: 'Jesus ist erwachsen. Johannes tauft ihn im Jordan, und Gott sagt: Du bist mein lieber Sohn!', source: 'Markus 1,9–11' },
    { text: 'Jesus zieht durch Galiläa und sagt: Gottes Reich ist nahe! Kehrt um und glaubt!', source: 'Markus 1,14–15' },
    { text: 'Du bist Andreas, ein Fischer. Mit deinem Bruder Petrus wirfst du das Netz aus.', source: 'Markus 1,16', action: 'Tippe, um das Netz zu werfen' },
    { text: 'Am Schluss wird nicht gesammelt, sondern ausgeteilt! Finde vorher diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Jesus ruft: Folgt mir nach! Sofort lassen Petrus und Andreas die Netze liegen.', source: 'Markus 1,17–18' },
    { at: 5700, text: 'Viele Kranke kommen zu Jesus, und er macht sie gesund.', source: 'Markus 1,32–34' },
    { at: ABOARD, text: 'Am Abend sagt Jesus: Kommt, wir fahren ans andere Ufer!', source: 'Markus 4,35–36' },
    { at: 9900, text: 'Ein gewaltiger Sturm! Die Wellen schlagen ins Boot, es läuft schon voll.', source: 'Markus 4,37' },
    { at: 13500, text: 'Und Jesus? Er schläft hinten im Boot.', source: 'Markus 4,38' },
    { at: 15400, text: 'Die Jünger wecken ihn: Lehrer, kümmert es dich nicht, dass wir untergehen?', source: 'Markus 4,38' },
    { at: CALM, text: 'Alle staunen: Wer ist er? Sogar Wind und Meer gehorchen ihm!', source: 'Markus 4,41' },
    { at: 18700, text: 'Tausende Menschen hören Jesus zu. Es wird spät, und alle haben Hunger.', source: 'Markus 6,34–36' },
    { at: 20200, text: 'Andreas sagt: Hier ist ein Junge mit fünf Broten. Aber was ist das für so viele?', source: 'Johannes 6,8–9' },
    { at: 23000, text: 'Jesus dankt Gott und bricht das Brot. Die Jünger teilen es aus.', source: 'Markus 6,41' },
  ],
  finds: [
    { name: 'Netz', sprite: 'net', at: 1800, text: 'Ein Netz! Jesus sagt: Von jetzt an sollt ihr Menschen für Gott gewinnen.', source: 'Markus 1,17' },
    { name: 'Samen', sprite: 'grain', at: 5000, text: 'Samen! Jesus erzählt: Gottes Wort ist wie Samen. In gutem Boden wächst es.', source: 'Markus 4,3–20' },
    { name: 'Kissen', sprite: 'cushion', at: 10500, text: 'Ein Kissen! Darauf schläft Jesus, mitten im Sturm.', source: 'Markus 4,38' },
    { name: 'Fisch', sprite: 'smallFish', at: 14500, text: 'Ein Fisch! Petrus, Andreas, Jakobus und Johannes waren alle Fischer.', source: 'Markus 1,16–20' },
    { name: 'Brote', sprite: 'loaves', at: 19500, text: 'Fünf Brote und zwei Fische! Mehr ist nicht da. Aber Jesus genügt das.', source: 'Johannes 6,9–11' },
    { name: 'Korb', sprite: 'basket', at: 24050, y: 8, text: 'Ein Korb! Gleich wirst du ihn brauchen: Es bleibt sogar noch etwas übrig.', source: 'Markus 6,43' },
  ],
  questions: [
    {
      text: 'Vier Männer tragen einen Gelähmten zu Jesus. Aber das Haus ist ganz voll. Was tun sie?',
      answers: ['Sie gehen wieder heim', 'Sie lassen ihn durchs Dach'], right: 1,
      yes: { text: 'Richtig! Jesus vergibt ihm seine Sünden und sagt: Steh auf und geh! Und er kann laufen.', source: 'Markus 2,1–12' },
      no: 'Noch nicht ganz: Diese Männer geben nicht auf. Wie kommt man noch in ein Haus hinein?',
    },
    {
      text: 'Das Boot ist voller Wasser, und die Jünger haben große Angst. Was macht Jesus?',
      answers: ['Er rudert ans Ufer', 'Er redet mit dem Sturm'], right: 1, parts: true,
      yes: { text: 'Richtig! Jesus sagt: Schweig, sei still! Der Wind legt sich, und alles ist ruhig.', source: 'Markus 4,39' },
      no: 'Noch nicht ganz: Jesus braucht kein Ruder. Wer hat das Meer gemacht?',
    },
  ],
  rescue: [
    { text: 'Was waren Petrus und Andreas von Beruf?', answers: ['Fischer', 'Hirten'], right: 0, source: 'Markus 1,16' },
    { text: 'Was tut Jesus zuerst im Sturm?', answers: ['Er rudert', 'Er schläft'], right: 1, source: 'Markus 4,38' },
    { text: 'Wie viele Brote hat der Junge?', answers: ['Fünf', 'Hundert'], right: 0, source: 'Johannes 6,9' },
  ],
  goal: { text: 'Geschafft! Wo Jesus ist, kann man schon sehen, wie Gottes Reich ist.', source: 'Markus 1,15 und Lukas 7,22' },
  treasure: [
    { text: 'Gott hatte versprochen: Mein Retter macht Kranke gesund. Jesus sagt: Heute ist es wahr geworden!', source: 'Lukas 4,17–21' },
    { text: 'Jesus sagt: Ich bin das Brot des Lebens. Wer zu mir kommt, wird nie mehr hungern.', source: 'Johannes 6,35' },
    { text: 'Jesus gab noch viel mehr als Brot. Er gab am Kreuz sein Leben für uns. Und er lebt!', source: 'Johannes 6,51 und Markus 10,45' },
  ],
  treasureSprite: 'loaves',
  serve: {
    from: MEADOW, to: 25780, guests: [24690, 24820, 24990, 25120, 25240, 25410, 25540, 25680],
    hint: { text: 'Teile aus! Tippe immer dann, wenn du vor jemandem stehst.', source: 'Markus 6,41' },
    missed: { text: 'Vorbei! Ein anderer Jünger bringt hier Brot. Achte auf den Nächsten.', source: '' },
    done: { text: 'Alle sind satt! Und zwölf Körbe voll bleiben übrig.', source: 'Markus 6,42–44' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  tricks: [    { at: 2900, hint: 'Am See werfen die Fischer ihre Netze aus!', source: 'Markus 1,16', parts: [
      { t: 76, kind: 'net' }, { t: 112, kind: 'barrel', roll: 4 }, { t: 147, kind: 'bird', hop: 1 }, { t: 182, kind: 'jars' }, { t: 218, kind: 'net' },
    ] },
    { at: 5850, hint: 'So viele Menschen, dass niemand mehr durchkommt!', source: 'Markus 2,2', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'barrel', roll: 5 }, { t: 147, kind: 'boulder' }, { t: 182, kind: 'jars' }, { t: 218, kind: 'barrel', roll: 2 },
    ] },
    { at: 8550, hint: 'Ein großer Sturm kommt auf! Nach der hohen Welle kommt sofort die nächste.', source: 'Markus 4,37', parts: [
      { t: 76, kind: 'crest' }, { t: 111, kind: 'wave', roll: 5 }, { t: 146, kind: 'crest', roll: 2 }, { t: 181, kind: 'wave' },
    ] },
    { at: 11700, hint: 'Die Wellen schlagen ins Boot! Manche rollen viel schneller heran.', source: 'Markus 4,37', parts: [
      { t: 76, kind: 'wave', roll: 2 }, { t: 111, kind: 'crest' }, { t: 147, kind: 'wave', roll: 6 }, { t: 180, kind: 'crest', roll: 1 }, { t: 218, kind: 'wave', roll: 4 },
    ] },
    { at: 14950, hint: 'Das Boot läuft voll! Welle um Welle, immer schneller.', source: 'Markus 4,37–38', parts: [
      { t: 76, kind: 'wave', roll: 1 }, { t: 112, kind: 'wave', roll: 3 }, { t: 148, kind: 'crest', roll: 2 }, { t: 184, kind: 'wave', roll: 5 },
    ] },
    { at: 20600, hint: 'Die Menschen laufen Jesus zu Fuß hinterher! Der Hang ist steinig.', source: 'Markus 6,33', parts: [
      { t: 76, kind: 'rockfall', roll: 4 }, { t: 110, pit: 20 }, { t: 159, kind: 'boulder' }, { t: 193, kind: 'rockfall', roll: 1 }, { t: 225, kind: 'rockfall', roll: 5 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'jars', 'bird', 'barrel'],
    ['wave', 'crest', 'wave', 'fish'],
    ['rock', 'bush', 'boulder', 'stump', 'rockfall'],
  ],
  extra: {
    at: [FULL], title: 'Zwölf Körbe', length: 9000, from: 27500, hero: 'andreas', waiting: 'jesus', item: 'bread', obstacles: ['rock', 'bush', 'stump'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Jesus sagt: Sammelt die Reste ein, damit nichts verloren geht!', source: 'Johannes 6,12' },
      { at: 4500, text: 'Tausende sind satt geworden, und es ist noch Brot da!', source: 'Johannes 6,10–13' },
    ],
    done: { text: 'Zwölf Körbe voll! Und am Anfang waren es nur fünf Brote.', source: 'Johannes 6,13' },
  },
}
