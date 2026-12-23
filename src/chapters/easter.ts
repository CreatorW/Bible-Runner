import type { Chapter } from '../chapter.ts'
import { jacob } from './jacob.ts'

export const GARDEN = 8000
export const GRAVE = 17000
export const MARY = 18300
export const HOMEWARD = 21000
export const HOUSE = 24850
export const MEETING = 26000

export const easter: Chapter = {
  number: 22,
  title: 'Auferstehung',
  scene: 'Johannes rennt mit Petrus um die Wette nach rechts, durch dunkle Gassen und einen Garten im Morgenlicht bis zum offenen Grab, dann zurück in die Stadt',
  sections: [{ name: 'Gassen', end: GARDEN }, { name: 'Garten', end: GRAVE }, { name: 'Er lebt!', end: MEETING }],
  intro: [
    { text: 'Es ist Sonntag, noch ganz früh. Seit Freitag liegt Jesus im Grab. Seine Freunde sind traurig.', source: 'Johannes 20,1 und Lukas 24,17' },
    { text: 'Maria Magdalena kommt gerannt: Der Stein ist weg! Sie haben den Herrn aus dem Grab genommen!', source: 'Johannes 20,1–2' },
    { text: 'Du bist Johannes. Petrus läuft schon los, schnell hinterher!', source: 'Johannes 20,3', action: 'Tippe, um die Tür aufzustoßen' },
    { text: 'Hol Petrus ein! Wer stolpert, fällt zurück. Und finde unterwegs das hier.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Petrus und Johannes laufen zum Grab. Es ist noch dunkel.', source: 'Johannes 20,1–3' },
    { at: 5700, text: 'Beide rennen los, aber Johannes ist schneller als Petrus.', source: 'Johannes 20,4' },
    { at: GARDEN, text: 'Das Grab liegt in einem Garten, nahe bei der Stadt.', source: 'Johannes 19,41–42' },
    { at: 9900, text: 'Frauen waren schon dort. Engel sagten ihnen: Er ist nicht hier, er ist auferstanden!', source: 'Lukas 24,4–6' },
    { at: 13500, text: 'Jesus hatte es vorher gesagt. Aber seine Freunde hatten es nicht verstanden.', source: 'Lukas 24,6–8 und Johannes 20,9' },
    { at: 15600, text: 'Die Sonne geht auf. Da vorn ist das Grab!', source: 'Markus 16,2' },
    { at: GRAVE, text: 'Die beiden gehen wieder heim. Maria bleibt am Grab stehen und weint.', source: 'Johannes 20,10–11' },
    { at: 18050, text: 'Da steht Jesus vor ihr! Er sagt: Maria! Und sie erkennt ihn.', source: 'Johannes 20,14–16' },
    { at: 20200, text: 'Maria läuft zu den Jüngern und ruft: Ich habe den Herrn gesehen!', source: 'Johannes 20,18' },
    { at: 23000, text: 'Am Abend sind die Jünger zusammen. Aus Angst haben sie die Türen zugeschlossen.', source: 'Johannes 20,19' },
    { at: 25000, text: 'Da steht Jesus mitten unter ihnen und sagt: Friede sei mit euch!', source: 'Johannes 20,19' },
  ],
  finds: [
    { name: 'Salböl', sprite: 'oil', at: 1700, text: 'Salböl! Die Frauen wollen den toten Jesus salben. Aber sie brauchen es nicht mehr.', source: 'Markus 16,1–6' },
    { name: 'Stein', sprite: 'roundStone', at: 5000, text: 'Der große Stein! Er ist weggerollt. Das Grab ist offen.', source: 'Lukas 24,2 und Johannes 20,1' },
    { name: 'Blume', sprite: 'flower', at: 10500, text: 'Eine Blume! In einem Garten kam der Tod in die Welt. In einem Garten wird er besiegt.', source: '1. Mose 3 und Johannes 19,41' },
    { name: 'Sonne', sprite: 'sun', at: 14500, text: 'Die Sonne! Am ersten Tag machte Gott das Licht. Am ersten Tag der Woche lebt Jesus.', source: '1. Mose 1,3–5 und Markus 16,2' },
    { name: 'Tücher', sprite: 'linen', at: 19500, text: 'Die Leinentücher! Darin war Jesus eingewickelt. Er braucht sie nicht mehr.', source: 'Johannes 19,40 und 20,5–7' },
    { name: 'Krone', sprite: 'crown', at: 24050, y: 8, text: 'Eine Krone! Jesus sagt: Ich war tot, und nun lebe ich für immer.', source: 'Hebräer 2,9 und Offenbarung 1,18' },
  ],
  questions: [
    {
      text: 'Am dritten Tag ist Jesus auferstanden. Jesus hatte es mit einer alten Geschichte erklärt. Mit welcher?',
      answers: ['Jona im großen Fisch', 'David und Goliat'], right: 0,
      yes: { text: 'Richtig! Jona war drei Tage im Fisch. So war Jesus im Grab und kam wieder heraus.', source: 'Matthäus 12,40' },
      no: 'Noch nicht ganz: Wer war drei Tage lang im Dunkeln und kam wieder ans Licht?',
    },
    {
      text: 'Johannes ist zuerst da und schaut ins offene Grab. Was sieht er?',
      answers: ['Einen Schatz aus Gold', 'Nur die Leinentücher'], right: 1,
      yes: { text: 'Richtig! Jesus ist nicht mehr da. Johannes geht hinein, sieht es und glaubt.', source: 'Johannes 20,5–8' },
      no: 'Noch nicht ganz: Darin war Jesus eingewickelt, als er ins Grab gelegt wurde.',
    },
  ],
  rescue: [
    { text: 'Was ist mit dem großen Stein am Grab?', answers: ['Er ist weggerollt', 'Er ist zerbrochen'], right: 0, source: 'Lukas 24,2' },
    { text: 'Für wen hält Maria Jesus zuerst?', answers: ['Für einen Soldaten', 'Für den Gärtner'], right: 1, source: 'Johannes 20,15' },
    { text: 'Was sagt Jesus zu seinen Jüngern?', answers: ['Friede sei mit euch!', 'Geht weg!'], right: 0, source: 'Johannes 20,19' },
  ],
  goal: { text: 'Geschafft! Jesus zeigt ihnen seine Hände und seine Seite. Er ist es wirklich, und alle freuen sich!', source: 'Johannes 20,20' },
  treasure: [
    { text: 'Ganz am Anfang versprach Gott: Einer wird die Schlange besiegen. Jesus hat gesiegt!', source: '1. Mose 3,15 und Hebräer 2,14' },
    { text: 'Der Tod hat nicht das letzte Wort. Jesus sagt: Ich lebe, und ihr sollt auch leben!', source: 'Johannes 14,19' },
    { text: 'Jesus starb am Kreuz für uns, und er lebt. Wer ihm vertraut, gehört für immer zu ihm. Auch du!', source: 'Johannes 11,25 und 20,31' },
  ],
  treasureSprite: 'sun',
  race: { until: GRAVE },
  pace: [{ at: 0, speed: 6.5 }, { at: GRAVE, speed: 9.5 }, { at: 17600, speed: 8 }, { at: 24300, speed: 7 }, { at: 25000, speed: 3 }],
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  tricks: [    { at: 2900, hint: 'Es ist noch dunkel! Unter den Tüchern nicht springen.', source: 'Johannes 20,1', parts: [
      { t: 76, kind: 'jars' }, { t: 111, kind: 'cart', roll: 4 }, { t: 147, kind: 'banner' }, { t: 180, kind: 'boulder' }, { t: 212, pit: 22 },
    ] },
    { at: 5850, hint: 'Petrus und Johannes laufen los! Über Krüge und Karren.', source: 'Johannes 20,3–4', parts: [
      { t: 76, kind: 'cart', roll: 5 }, { t: 110, kind: 'bricks' }, { t: 144, kind: 'banner' }, { t: 178, kind: 'jars' }, { t: 213, pit: 20 },
    ] },
    { at: 8550, hint: 'Da ist der Garten! Lauf durch Büsche und Dornen.', source: 'Johannes 19,41', parts: [
      { t: 76, kind: 'thorns' }, { t: 112, kind: 'bush' }, { t: 147, kind: 'log', roll: 3 }, { t: 183, kind: 'stump' },
    ] },
    { at: 11700, hint: 'Johannes läuft voraus, schneller als Petrus!', source: 'Johannes 20,4', parts: [
      { t: 76, kind: 'thorns' }, { t: 110, kind: 'log', roll: 4 }, { t: 144, pit: 24 }, { t: 194, kind: 'bush' }, { t: 226, kind: 'boulder' },
    ] },
    { at: 17550, hint: 'Jesus schickt Maria zu seinen Jüngern! Schnell durch den Garten.', source: 'Johannes 20,17', parts: [
      { t: 76, kind: 'bush' }, { t: 112, kind: 'rock' }, { t: 148, kind: 'stump' },
    ] },
    { at: 20600, hint: 'Maria hat eine große Nachricht! Von Stein zu Stein in die Stadt.', source: 'Johannes 20,18', parts: [
      { t: 78, pit: 114 }, { t: 91, step: 17, y: 112 }, { t: 125, step: 17, y: 78 }, { t: 159, step: 17, y: 112 }, { t: 228, kind: 'jars' },
    ] },
  ],
  obstacles: [
    ['jars', 'cart', 'bricks', 'banner'],
    ['rock', 'bush', 'stump', 'thorns', 'log'],
    ['rock', 'bush', 'boulder', 'jars', 'rockfall'],
  ],
  extra: {
    at: [22800], title: 'Zurück aus Emmaus', length: 8800, land: jacob, from: 38000, back: true, hero: 'man', crew: ['simon'], item: 'heart', obstacles: ['rock', 'bush', 'bird'],
    sparks: [1300, 5000, 7900],
    story: [
      { at: 0, text: 'In Emmaus bricht Jesus das Brot, und zwei Jünger erkennen ihn! Schnell zurück!', source: 'Lukas 24,30–33' },
      { at: 4200, text: 'Unterwegs hatte er ihnen die Schrift erklärt. Da brannte ihr Herz!', source: 'Lukas 24,27.32' },
    ],
    tricks: [
      { at: 2100, hint: 'Der Heimweg am Abend! Steine rollen, und ein Graben ist breit.', parts: [
        { t: 76, kind: 'rock' }, { t: 112, kind: 'rockfall', roll: 4 }, { t: 146, pit: 24 }, { t: 196, kind: 'bush' }, { t: 230, kind: 'boulder' },
      ] },
      { at: 5800, hint: 'Über den Bach! Spring von Stein zu Stein.', parts: [
        { t: 80, pit: 130 }, { t: 95, step: 18, y: 130 }, { t: 134, step: 18, y: 110 }, { t: 174, step: 18, y: 130 },
      ] },
    ],
    done: { text: 'In Jerusalem hören sie: Der Herr ist wirklich auferstanden!', source: 'Lukas 24,33–34' },
  },
}
