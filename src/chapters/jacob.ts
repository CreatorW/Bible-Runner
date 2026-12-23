import type { Chapter } from '../chapter.ts'
import { david } from './david.ts'

export const BETHEL = 8000
export const AWAKE = 15400
export const HOMEWARD = 17000
export const PEACE = 26000

export const jacob: Chapter = {
  number: 6,
  title: 'Jakob',
  scene: 'Jakob läuft nach rechts und springt über Felsen und Wolken auf mehreren Ebenen',
  sections: [{ name: 'Flucht', end: BETHEL }, { name: 'Traum', end: HOMEWARD }, { name: 'Heimweg', end: PEACE }],
  intro: [
    { text: 'Isaak hat Zwillinge: Esau und Jakob. Esau ist der Ältere, und das ist etwas Besonderes.', source: '1. Mose 25,24–28' },
    { text: 'Esau kommt hungrig heim. Jakob gibt ihm Suppe, aber nur im Tausch gegen das Vorrecht des Ältesten.', source: '1. Mose 25,29–34', action: 'Tippe zum Umrühren' },
    { text: 'Später belügt Jakob sogar seinen Vater. Esau ist wütend, und Jakob muss fliehen.', source: '1. Mose 27' },
    { text: 'Spring auf Felsen und Wolken und lauf oben weiter! Finde diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Jakob ist ganz allein unterwegs. Bald geht die Sonne unter.', source: '1. Mose 28,10–11' },
    { at: BETHEL, text: 'Jakob träumt: Eine Leiter reicht bis in den Himmel, und Engel steigen auf und ab.', source: '1. Mose 28,12' },
    { at: AWAKE, text: 'Jakob wacht auf und staunt: „Hier ist die Pforte des Himmels!“', source: '1. Mose 28,16–17' },
    { at: HOMEWARD, text: 'Jakob hat jetzt eine große Familie. Alle ziehen mit ihm nach Hause.', source: '1. Mose 31,17–18' },
    { at: 20500, text: 'In der Nacht ringt jemand mit Jakob. Er lässt nicht los, bis er gesegnet wird. Jetzt heißt er Israel.', source: '1. Mose 32,25–30' },
    { at: 24300, text: 'Die Sonne geht auf, und die Brüder haben Frieden.', source: '1. Mose 32,32 und 33,4' },
  ],
  finds: [
    { name: 'Linsen', sprite: 'lentils', at: 1800, text: 'Eine Schüssel Linsen! Dafür gab Esau sein Vorrecht her.', source: '1. Mose 25,34' },
    { name: 'Stein', sprite: 'pillow', at: 5000, y: 8, text: 'Ein Stein! Den legt Jakob unter seinen Kopf und schläft ein.', source: '1. Mose 28,11' },
    { name: 'Leiter', sprite: 'heavenLadder', at: 10480, y: -32, text: 'Die Leiter! Sie steht auf der Erde und reicht bis in den Himmel.', source: '1. Mose 28,12' },
    { name: 'Öl', sprite: 'oil', at: 14200, y: 8, text: 'Ein Krug Öl! Jakob gießt es auf den Stein und nennt den Ort Bethel: Haus Gottes.', source: '1. Mose 28,18–19' },
    { name: 'Geschenk', sprite: 'ram', at: 19400, text: 'Ein Geschenk für Esau! Jakob schickt ihm viele Tiere voraus.', source: '1. Mose 32,14–22' },
    { name: 'Herz', sprite: 'heart', at: 23450, y: 8, text: 'Ein Herz! Esau läuft Jakob entgegen, umarmt ihn, und beide weinen.', source: '1. Mose 33,4' },
  ],
  questions: [
    {
      text: 'Jakob hat gelogen. Jetzt liegt er allein in der Nacht. Lässt Gott ihn im Stich?',
      answers: ['Ja, er ist selbst schuld', 'Nein, Gott geht mit ihm'], right: 1, parts: true,
      yes: { text: 'Richtig! Gott sagt im Traum zu ihm: Ich bin bei dir und passe auf dich auf, wohin du auch gehst.', source: '1. Mose 28,15' },
      no: 'Noch nicht ganz: Lügen ist falsch und hat Folgen. Aber hört Gott deshalb auf, Jakob lieb zu haben?',
    },
    {
      text: 'Nach vielen Jahren will Jakob heim. Aber dort lebt Esau, den er betrogen hat. Was ist richtig?',
      answers: ['Hingehen und Frieden suchen', 'Einen Bogen um Esau machen'], right: 0,
      yes: { text: 'Richtig! Jakob hat große Angst, aber er betet und geht Esau entgegen.', source: '1. Mose 32,10–13 und 33,3' },
      no: 'Noch nicht ganz: Wer immer ausweicht, bekommt keinen Frieden. Was könnte Jakob mutig tun?',
    },
  ],
  rescue: [
    { text: 'Wofür gibt Esau sein Vorrecht her?', answers: ['Für ein Pferd', 'Für ein Linsengericht'], right: 1, source: '1. Mose 25,34' },
    { text: 'Was legt Jakob beim Schlafen unter seinen Kopf?', answers: ['Einen Stein', 'Einen Mantel'], right: 0, source: '1. Mose 28,11' },
    { text: 'Welchen neuen Namen bekommt Jakob?', answers: ['Abraham', 'Israel'], right: 1, source: '1. Mose 32,29' },
  ],
  goal: { text: 'Geschafft! Jakob hat betrogen, aber Gott blieb bei ihm und hat ihn verändert.', source: '1. Mose 28,15 und 32,29' },
  treasure: [
    { text: 'Jakob sah eine Leiter vom Himmel zur Erde. Er musste nicht hinaufklettern: Gott kam ihm nahe.', source: '1. Mose 28,12–15' },
    { text: 'Jesus sagt: Bei mir werdet ihr den Himmel offen sehen. Er ist die Verbindung zwischen Gott und uns.', source: 'Johannes 1,51' },
    { text: 'Am Kreuz hat Jesus den Weg zu Gott frei gemacht. Auch wer etwas falsch gemacht hat, darf kommen.', source: '1. Petrus 3,18' },
  ],
  treasureSprite: 'heavenLadder',
  platforms: [
    { at: 1560, w: 440, y: 84 },
    { at: 4560, w: 260, y: 84 }, { at: 4880, w: 340, y: 44 },
    { at: 9700, w: 260, y: 84 }, { at: 10020, w: 260, y: 44 }, { at: 10340, w: 340, y: 4 },
    { at: 13700, w: 280, y: 84 }, { at: 14040, w: 380, y: 44 },
    { at: 19160, w: 440, y: 84 },
    { at: 22960, w: 280, y: 84 }, { at: 23300, w: 360, y: 44 },
  ],
  deeds: [{
    at: 22350, kind: 'hold', sprite: 'heart',
    hint: { text: 'Jakob ringt bis zum Morgen! Halte und lass los, damit das Herz im goldenen Bereich bleibt.', source: '1. Mose 32,25' },
    miss: { text: 'Nicht loslassen, Jakob!', source: '1. Mose 32,27' },
    done: { text: 'Jakob sagt: Ich lasse dich nicht los, bis du mich segnest! Und er wird gesegnet.', source: '1. Mose 32,27–30' },
  }],
  tricks: [    { at: 2500, hint: 'Jakob muss vor Esau fliehen, über Berge und Schluchten!', source: '1. Mose 27,43–44', parts: [
      { t: 80, pit: 104 }, { t: 92, step: 28, y: 112 }, { t: 142, step: 28, y: 92 }, { t: 226, kind: 'rockfall', roll: 3 },
    ] },
    { at: 5850, hint: 'Die Sonne ist weg, und überall liegen Steine. Einer wird gleich Jakobs Kissen.', source: '1. Mose 28,11', parts: [
      { t: 76, kind: 'rock' }, { t: 112, kind: 'boulder' }, { t: 148, kind: 'rock' }, { t: 184, kind: 'boulder' }, { t: 220, kind: 'rock' },
    ] },
    { at: 11700, hint: 'Die Leiter reicht bis in den Himmel! Spring Stufe um Stufe hinauf.', source: '1. Mose 28,12', parts: [
      { t: 80, pit: 136 }, { t: 92, step: 26, y: 106 }, { t: 136, step: 26, y: 70 }, { t: 180, step: 26, y: 34 },
    ] },
    { at: 20000, hint: 'Jakob geht nachts über den Fluss Jabbok! Die Steine sind schmal, spring im Takt.', source: '1. Mose 32,23–24', parts: [
      { t: 80, pit: 130 }, { t: 96, step: 17, y: 128 }, { t: 134, step: 17, y: 128 }, { t: 172, step: 17, y: 128 },
    ] },
    { at: 24050, hint: 'Schafe, Kamele und Kühe! Jakob schenkt Esau ganze Herden.', source: '1. Mose 33,8–11', parts: [
      { t: 76, kind: 'sheep', hop: 1 }, { t: 111, kind: 'camel' }, { t: 147, kind: 'cow' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'rockfall'],
    ['rock', 'bush', 'boulder', 'rockfall'],
    ['rock', 'bush', 'jars', 'boulder', 'sheep'],
  ],
  extra: {
    at: [16200], title: 'Bei Laban', length: 7500, land: david, from: 300, hero: 'jacob', waiting: 'rahel', obstacles: ['rock', 'bush', 'stump'],
    story: [
      { at: 0, text: 'Jakob kommt zu Laban. Am Brunnen trifft er Rahel mit ihren Schafen.', source: '1. Mose 29,9–10' },
      { at: 2200, text: 'Sieben Jahre arbeitet Jakob für Rahel. Sie kommen ihm vor wie ein paar Tage.', source: '1. Mose 29,20' },
      { at: 5600, text: 'Doch Laban betrügt ihn. Jakob muss noch einmal sieben Jahre arbeiten.', source: '1. Mose 29,25–27' },
    ],
    tricks: [{ at: 3600, hint: 'Labans Schafe hüpfen durcheinander! Drüber oder drunter durch?', parts: [
      { t: 76, kind: 'sheep', hop: 0 }, { t: 112, kind: 'sheep', hop: 1 }, { t: 147, kind: 'boulder' }, { t: 184, kind: 'sheep', hop: 0 }, { t: 220, kind: 'sheep', hop: 1 },
    ] }],
    done: { text: 'Rahel wird seine Frau. Später sagt Gott: Geh wieder nach Hause, ich bin bei dir!', source: '1. Mose 29,28 und 31,3' },
  },
}
