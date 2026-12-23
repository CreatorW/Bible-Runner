import type { Chapter } from '../chapter.ts'
import { joseph } from './joseph.ts'

export const CAMP = 8000
export const PROMISE = 17000
export const MORNING = 26000

export const abraham: Chapter = {
  number: 5,
  title: 'Abraham',
  scene: 'Abraham und Sara laufen nachts nach rechts durch die Wüste und sehen nur ein Stück des Weges',
  sections: [{ name: 'Aufbruch', end: CAMP }, { name: 'Sterne', end: PROMISE }, { name: 'Isaak', end: MORNING }],
  intro: [
    { text: 'Gott hat einen Plan für alle Völker. Er fängt mit einem einzigen Mann an: Abraham.', source: '1. Mose 12,1–3' },
    { text: 'Gott sagt: Geh in ein Land, das ich dir zeigen will! Durch dich sollen alle Völker gesegnet werden.', source: '1. Mose 12,1–3' },
    { text: 'Abraham weiß nicht, wohin es geht. Aber er vertraut Gott. Hilf ihm, das Zelt abzubauen!', source: '1. Mose 12,4–5', action: 'Tippe zum Abbauen' },
    { text: 'Es wird dunkel. Mit jedem Stern siehst du weiter. Finde auch diese sechs Dinge!', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Abraham zieht los, mit seiner Frau Sara, mit Lot und vielen Tieren.', source: '1. Mose 12,5' },
    { at: CAMP, text: 'Abraham wohnt in Zelten. Er wird alt, aber ein Kind hat er nicht.', source: '1. Mose 13,18 und 15,2–3' },
    { at: 15600, text: 'Eines Nachts redet Gott wieder mit Abraham: Hab keine Angst!', source: '1. Mose 15,1' },
    { at: PROMISE, text: 'Gott schließt einen Bund mit ihm. Abraham heißt: Vater vieler Völker.', source: '1. Mose 17,4–5' },
    { at: 21900, text: 'Sara bekommt wirklich ein Kind! Es heißt Isaak, das bedeutet: Er lacht.', source: '1. Mose 21,2–6' },
    { at: 24300, text: 'Die Sonne geht auf. Gott hält, was er verspricht!', source: '1. Mose 21,1' },
  ],
  finds: [
    { name: 'Stab', sprite: 'staff', at: 1800, text: 'Ein Wanderstab! Abraham ist schon 75 Jahre alt, als er losgeht.', source: '1. Mose 12,4' },
    { name: 'Altar', sprite: 'altar', at: 5000, text: 'Ein Altar! Im neuen Land betet Abraham zu Gott.', source: '1. Mose 12,7–8' },
    { name: 'Brunnen', sprite: 'well', at: 10500, text: 'Ein Brunnen! Abraham hat ihn gegraben, für Menschen und Tiere.', source: '1. Mose 21,30' },
    { name: 'Feuer', sprite: 'flame', at: 14200, text: 'Ein Feuer! Mit Rauch und Feuer besiegelt Gott seinen Bund.', source: '1. Mose 15,17–18' },
    { name: 'Brot', sprite: 'bread', at: 19400, text: 'Brot für drei Gäste! Sie sagen: In einem Jahr hat Sara einen Sohn.', source: '1. Mose 18,6–10' },
    { name: 'Widder', sprite: 'ram', at: 23300, text: 'Ein Widder! Gott hat ihn gegeben, damit Isaak leben kann.', source: '1. Mose 22,13–14' },
  ],
  questions: [
    {
      text: 'Die Hirten von Abraham und Lot streiten, wer das gute Land bekommt. Was macht Abraham?',
      answers: ['Lot darf zuerst wählen', 'Er nimmt sich das Beste'], right: 0,
      yes: { text: 'Richtig! Abraham will Frieden und gibt nach. Er weiß: Gott sorgt für ihn.', source: '1. Mose 13,8–15' },
      no: 'Noch nicht ganz: Wer alles für sich nimmt, macht den Streit größer. Wie kann Frieden werden?',
    },
    {
      text: 'Gott verspricht Abraham ein Kind. Aber er und Sara sind schon sehr alt! Was macht Abraham?',
      answers: ['Er gibt die Hoffnung auf', 'Er glaubt Gott'], right: 1, parts: true,
      yes: { text: 'Richtig! Gott sagt: Schau zum Himmel und zähle die Sterne. So groß wird deine Familie!', source: '1. Mose 15,5–6' },
      no: 'Noch nicht ganz: Für Abraham sieht es unmöglich aus. Aber wer hat es ihm versprochen?',
    },
  ],
  rescue: [
    { text: 'Wie heißt Abrahams Frau?', answers: ['Sara', 'Rut'], right: 0, source: '1. Mose 12,5' },
    { text: 'Womit vergleicht Gott Abrahams viele Nachkommen?', answers: ['Mit Schafen', 'Mit den Sternen'], right: 1, source: '1. Mose 15,5' },
    { text: 'Wie heißt der Sohn von Abraham und Sara?', answers: ['Isaak', 'Mose'], right: 0, source: '1. Mose 21,3' },
  ],
  goal: { text: 'Geschafft! Abraham ging los, ohne den Weg zu kennen. Er hat Gott vertraut.', source: 'Hebräer 11,8' },
  treasure: [
    { text: 'Einmal sollte Abraham sogar Isaak hergeben. Aber Gott hielt ihn auf und gab selbst einen Widder.', source: '1. Mose 22,1–14' },
    { text: 'Viel später gab Gott seinen eigenen Sohn für uns: Jesus. Er stammt aus Abrahams Familie.', source: 'Johannes 3,16 und Matthäus 1,1' },
    { text: 'Jesus starb am Kreuz und lebt. Durch ihn kommt der Segen, den Gott Abraham versprach, zu allen Völkern.', source: 'Galater 3,14' },
  ],
  treasureSprite: 'star',
  sparks: [900, 2350, 7750, 8650, 14650, 16750, 18100, 24500, 25300],
  sparkName: 'Sterne',
  deeds: [{
    at: 17560, kind: 'catch', items: ['ravenA', 'ravenB', 'ravenA', 'ravenA', 'ravenB'],
    hint: { text: 'Raubvögel stürzen sich auf Abrahams Opfer! Tippe, wenn einer im Ring ist, und verscheuch ihn.', source: '1. Mose 15,11' },
    miss: { text: 'Der war schneller! Er kommt noch einmal.', source: '1. Mose 15,11' },
    done: { text: 'Alle Vögel sind weg. Und Gott schließt seinen Bund mit Abraham!', source: '1. Mose 15,11.18' },
  }],
  tricks: [    { at: 2900, hint: 'Gott sagt: Geh aus deinem Land! Unterwegs treibt der Wind Büsche heran.', source: '1. Mose 12,1', parts: [
      { t: 76, kind: 'tumbleweed', roll: 3, hop: 1 }, { t: 114, kind: 'rock' }, { t: 156, kind: 'tumbleweed', roll: 3, hop: 0 }, { t: 196, kind: 'tumbleweed', roll: 4, hop: 1 },
    ] },
    { at: 6100, hint: 'Abraham zieht immer weiter nach Süden, durch trockenes Land.', source: '1. Mose 12,9', parts: [
      { t: 76, kind: 'rockfall', roll: 3 }, { t: 112, pit: 18 }, { t: 158, kind: 'boulder' },
    ] },
    { at: 8900, hint: 'Abraham schlägt seine Zelte bei Hebron auf! Unter den Tüchern nicht springen.', source: '1. Mose 13,18', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'banner' }, { t: 148, kind: 'tumbleweed', roll: 4 },
    ] },
    { at: 11700, hint: 'Das Tal Siddim ist voller Gruben! Schau im Dunkeln genau hin.', source: '1. Mose 14,10', parts: [
      { t: 76, pit: 22 }, { t: 118, pit: 12 }, { t: 154, pit: 25 }, { t: 200, pit: 16 },
    ] },
    { at: 14900, hint: 'Lot ist gefangen! Abraham jagt nachts hinterher und holt alle zurück.', source: '1. Mose 14,14–16', parts: [
      { t: 76, kind: 'camel', roll: 3 }, { t: 112, kind: 'boulder' }, { t: 148, kind: 'jars' },
    ] },
    { at: 20600, hint: 'Drei Gäste! Abraham läuft ihnen zwischen den Zelten entgegen.', source: '1. Mose 18,2', parts: [
      { t: 76, kind: 'jar' }, { t: 73, kind: 'banner', hang: 30 }, { t: 122, kind: 'boulder' }, { t: 160, pit: 24 }, { t: 208, kind: 'jar' }, { t: 205, kind: 'banner', hang: 30 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'tumbleweed'],
    ['rock', 'jars', 'bush', 'boulder', 'tumbleweed'],
    ['rock', 'jars', 'bush', 'boulder', 'tumbleweed', 'banner'],
  ],
  extra: {
    at: [5550], title: 'Durch die Wüste', length: 9000, land: joseph, from: -9500, hero: 'abraham', crew: ['sara'], wind: '#d9b36c', obstacles: ['tumbleweed', 'bird'],
    story: [
      { at: 0, text: 'Der Weg ist weit und windig. In den Böen kommt alles schneller heran!', source: '1. Mose 12,4–5' },
      { at: 4500, text: 'Abraham weiß nicht, wohin er kommt. Aber er vertraut Gott.', source: 'Hebräer 11,8' },
    ],
    done: { text: 'Im Land Kanaan sagt Gott: Deinen Nachkommen will ich dieses Land geben!', source: '1. Mose 12,7' },
  },
}
