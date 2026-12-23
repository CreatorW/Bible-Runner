import type { Chapter } from '../chapter.ts'

export const SPRING = 8000
/** Ab hier gehen die Ängstlichen heim, und ab hier bleiben nur dreihundert. */
export const FEARFUL = 11500
export const CHOSEN = 15600
export const CAMP = 17000
export const FLIGHT = 26000

export const gideon: Chapter = {
  number: 10.5,
  title: 'Gideon',
  scene: 'Gideon läuft nach rechts, von seinem Dorf Ofra über die Quelle Harod bis zum Lager der Midianiter im Tal',
  sections: [{ name: 'Ofra', end: SPRING }, { name: 'Dreihundert', end: CAMP }, { name: 'Das Lager', end: FLIGHT }],
  intro: [
    { text: 'Israel hat Gott wieder vergessen. Sieben Jahre lang kommen die Midianiter und nehmen dem Volk alles weg, was auf den Feldern wächst.', source: 'Richter 6,1–6' },
    { text: 'Das Volk schreit zu Gott um Hilfe. Und Gott hört es.', source: 'Richter 6,6–10' },
    { text: 'Gideon hat noch etwas Weizen. In einer Kelter, wo man sonst Trauben presst, soll ihn keiner finden.', source: 'Richter 6,11', action: 'Tippe und bring die Garben in die Kelter' },
    { text: 'Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Schnell zur Kelter, bevor die Midianiter kommen!', source: 'Richter 6,11' },
    { at: 1400, text: 'Ein Engel sagt zu Gideon: Der HERR ist mit dir, du starker Held!', source: 'Richter 6,12' },
    { at: 4300, text: 'Gideon sagt: Ich soll Israel retten? Ich bin doch der Jüngste in meiner Familie!', source: 'Richter 6,15' },
    { at: SPRING, text: 'Gideon bittet Gott um ein Zeichen. Und dann noch einmal. Gott hat Geduld mit ihm.', source: 'Richter 6,36–40' },
    { at: 9900, text: 'Zweiunddreißigtausend Männer kommen! Gott sagt: Das sind zu viele. Wer Angst hat, darf nach Hause.', source: 'Richter 7,2–3' },
    { at: 13500, text: 'Zehntausend sind noch da. Am Wasser prüft Gott die Männer.', source: 'Richter 7,3–5' },
    { at: CHOSEN, text: 'Dreihundert trinken das Wasser aus der Hand. Nur sie dürfen bleiben!', source: 'Richter 7,6–7' },
    { at: CAMP, text: 'Unten im Tal liegen die Feinde, so viele wie Heuschrecken.', source: 'Richter 7,12' },
    { at: 21000, text: 'Gideon betet Gott an und ruft: Steht auf! Gott gibt uns den Sieg.', source: 'Richter 7,15' },
    { at: 23200, text: 'Drei Gruppen, und jeder hat ein Horn und einen Krug mit einer Fackel darin.', source: 'Richter 7,16' },
  ],
  finds: [
    { name: 'Weizen', sprite: 'grain', at: 2000, text: 'Weizen! Gideon hat ihn vor den Midianitern gerettet.', source: 'Richter 6,11' },
    { name: 'Altar', sprite: 'altar', at: 5000, text: 'Ein Altar! Gideon baut ihn und nennt ihn: Der HERR ist Friede.', source: 'Richter 6,24' },
    { name: 'Wolle', sprite: 'fleece', at: 9000, text: 'Wolle! In einer Nacht ist nur sie nass vom Tau, in der nächsten nur der Boden.', source: 'Richter 6,36–40' },
    { name: 'Quelle', sprite: 'well', at: 10500, text: 'Wasser! An der Quelle Harod lagert Gideon mit seinen Männern.', source: 'Richter 7,1' },
    { name: 'Horn', sprite: 'horn', at: 19400, text: 'Ein Horn! Jeder der dreihundert Männer bekommt eins.', source: 'Richter 7,16' },
    { name: 'Fackel', sprite: 'torch', at: 23700, text: 'Eine Fackel! Im Krug versteckt sieht sie keiner.', source: 'Richter 7,16' },
  ],
  questions: [
    {
      text: 'Gideon fühlt sich klein und schwach. Was sagt Gott zu ihm?',
      answers: ['Ich bin bei dir', 'Dann suche ich einen anderen'], right: 0,
      yes: { text: 'Richtig! Gott sagt: Ich bin bei dir. Darum wirst du es schaffen.', source: 'Richter 6,16' },
      no: 'Noch nicht ganz: Was macht Gott mit Menschen, die sich klein fühlen?',
    },
    {
      text: 'Nur dreihundert Männer gegen ein riesiges Heer! Warum will Gott so wenige?',
      answers: ['Mehr passen nicht ins Tal', 'Alle sollen merken: Gott rettet'], right: 1,
      yes: { text: 'Richtig! Israel soll nicht sagen: Wir haben uns selbst gerettet.', source: 'Richter 7,2' },
      no: 'Noch nicht ganz: Wer hat gewonnen, wenn so wenige siegen?',
    },
  ],
  rescue: [
    { text: 'Wo drischt Gideon heimlich seinen Weizen?', answers: ['In einer Kelter', 'Im Tempel'], right: 0, source: 'Richter 6,11' },
    { text: 'Wie viele Männer nimmt Gideon am Ende mit?', answers: ['Zehntausend', 'Dreihundert'], right: 1, source: 'Richter 7,7' },
    { text: 'Was zerschlagen Gideons Männer in der Nacht?', answers: ['Ihre Krüge', 'Ihre Hörner'], right: 0, source: 'Richter 7,19' },
  ],
  goal: { text: 'Geschafft! Die Feinde laufen durcheinander und fliehen. Gott hat sein Volk gerettet.', source: 'Richter 7,21–22' },
  treasure: [
    { text: 'Gideon war klein und hatte Angst. Aber Gott war mit ihm.', source: 'Richter 6,15–16' },
    { text: 'Der Prophet Jesaja denkt an diesen Tag und verspricht: Uns ist ein Kind geboren! Es heißt Friedefürst.', source: 'Jesaja 9,3.5' },
    { text: 'Dieses Kind ist Jesus. Er ist das Licht, das in der Dunkelheit leuchtet, und schenkt uns Frieden mit Gott.', source: 'Johannes 1,5 und Römer 5,1' },
  ],
  treasureSprite: 'torch',
  deeds: [
    {
      at: 1350, kind: 'guard', sprite: 'sheaf', danger: 'midianB',
      hint: { text: 'Tippe, um Weizen zu dreschen. Kommt ein Midianiter, halte gedrückt und versteck dich!', source: 'Richter 6,11' },
      miss: { text: 'Versteck dich! Halte gedrückt, bis er weg ist.', source: 'Richter 6,11' },
      done: { text: 'Der Weizen ist gerettet. Aber da sitzt jemand unter dem Baum!', source: 'Richter 6,11–12' },
    },
    {
      at: 25350, kind: 'catch', items: ['horn', 'waterJar', 'torch', 'horn', 'waterJar', 'torch'],
      hint: { text: 'Jetzt! Tippe, wenn Horn, Krug oder Fackel im Ring ist: blasen, zerschlagen, leuchten!', source: 'Richter 7,19–20' },
      miss: { text: 'Alle zur gleichen Zeit! Es kommt noch einmal.', source: 'Richter 7,19–20' },
      done: { text: 'Alle rufen: Für den HERRN und für Gideon!', source: 'Richter 7,18.20' },
    },
  ],
  tricks: [
    { at: 2900, hint: 'Gideon reißt nachts den Altar des Götzen Baal um! Über Steine und Balken.', source: 'Richter 6,25–27', parts: [
      { t: 76, kind: 'boulder' }, { t: 112, kind: 'log', roll: 3 }, { t: 147, kind: 'rock' }, { t: 183, kind: 'log', roll: 5 },
    ] },
    { at: 5850, hint: 'Gideons Boten laufen durch das ganze Land und rufen Männer zusammen!', source: 'Richter 6,34–35', parts: [
      { t: 76, kind: 'rock' }, { t: 111, pit: 20 }, { t: 160, kind: 'bush' }, { t: 195, kind: 'boulder' }, { t: 231, kind: 'rock' },
    ] },
    { at: 11700, hint: 'Früh am Morgen geht es zur Quelle Harod, über Steine und Büsche.', source: 'Richter 7,1', parts: [
      { t: 76, kind: 'bush' }, { t: 112, kind: 'boulder' }, { t: 147, kind: 'thorns' }, { t: 183, kind: 'rock' },
    ] },
    { at: 14400, hint: 'Hinunter ans Wasser! Spring über die Rinnen.', source: 'Richter 7,5', parts: [
      { t: 76, pit: 18 }, { t: 118, pit: 22 }, { t: 164, pit: 16 },
    ] },
    { at: 17500, hint: 'So viele Kamele wie Sand am Meer!', source: 'Richter 7,12', parts: [
      { t: 76, kind: 'camel', roll: 2 }, { t: 112, kind: 'camel', roll: 4 }, { t: 147, kind: 'jars' }, { t: 182, kind: 'camel', roll: 1 },
    ] },
    { at: 20900, hint: 'Leise in drei Gruppen um das Lager herum! Unter den Zelttüchern nicht springen.', source: 'Richter 7,16–19', parts: [
      { t: 76, kind: 'boulder' }, { t: 112, kind: 'banner' }, { t: 150, kind: 'jars' }, { t: 186, kind: 'rock' },
    ] },
  ],
  obstacles: [
    ['sheaf', 'rock', 'bush', 'log'],
    ['rock', 'bush', 'boulder', 'thorns'],
    ['camel', 'jars', 'boulder', 'banner', 'rock'],
  ],
  extra: {
    at: [20300], title: 'Mit Pura ins Lager', length: 8000, from: 17600, hero: 'gideon', partner: 'builder', night: 0.3, item: 'lamp', obstacles: ['jars', 'rock', 'boulder'],
    sparks: [1500, 3000, 6300],
    story: [
      { at: 0, text: 'Gideon schleicht nachts mit seinem Diener Pura zum Lager. Pura springt kurz nach dir.', source: 'Richter 7,10–11' },
      { at: 3700, text: 'Ein Mann erzählt seinen Traum: Ein Gerstenbrot rollte ins Lager und warf ein Zelt um!', source: 'Richter 7,13' },
    ],
    done: { text: 'Sein Freund sagt: Das ist Gideon! Gott gibt ihm den Sieg.', source: 'Richter 7,14' },
  },
}
