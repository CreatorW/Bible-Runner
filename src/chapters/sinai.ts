import type { Chapter } from '../chapter.ts'

export const ROCK = 8000
export const CALF = 17000
export const PEAK = 21900
export const TENT = 26000

export const sinai: Chapter = {
  number: 9,
  title: 'Sinai',
  scene: 'Eine Israelitin läuft nach rechts, durch die Wüste am rauchenden Berg Sinai vorbei bis zum Zelt Gottes',
  sections: [{ name: 'Wüste', end: ROCK }, { name: 'Berg', end: CALF }, { name: 'Bund', end: TENT }],
  intro: [
    { text: 'Israel ist frei! Aber in der Wüste gibt es nichts zu essen, und alle schimpfen.', source: '2. Mose 16,1–3' },
    { text: 'Am Morgen liegt etwas Weißes auf dem Boden: Manna! Gott schickt Brot vom Himmel.', source: '2. Mose 16,13–15', action: 'Tippe zum Aufsammeln' },
    { text: 'Jeder soll nur so viel nehmen, wie er braucht. Was übrig bleibt, verdirbt.', source: '2. Mose 16,16–20' },
    { text: 'Fülle deinen Korb mit Manna. Ist er voll, spring darüber! Finde auch diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Lauf durch das Manna, bis dein Korb voll ist.', source: '2. Mose 16,16' },
    { at: 5700, text: 'Vierzig Jahre lang gibt Gott seinem Volk Manna. Jeden Tag reicht es.', source: '2. Mose 16,18.35' },
    { at: ROCK, text: 'Wasser aus dem Felsen! Alle können trinken.', source: '2. Mose 17,6' },
    { at: 9500, text: 'Der Berg Sinai raucht und bebt. Es donnert und blitzt, denn Gott kommt herab.', source: '2. Mose 19,16–18' },
    { at: 13000, text: 'Gott gibt zehn gute Gebote. Zum Beispiel: Ehre deine Eltern, stiehl nicht, lüge nicht.', source: '2. Mose 20,1–17' },
    { at: 15600, text: 'Das Volk verspricht: Wir wollen alles tun, was Gott sagt! Das ist der Bund am Sinai.', source: '2. Mose 24,3–8' },
    { at: CALF, text: 'Das Volk hat sein Versprechen gebrochen. Mose zerschmettert die Tafeln.', source: '2. Mose 32,19' },
    { at: PEAK, text: 'Mose bittet für das Volk, und Gott vergibt. Es gibt neue Tafeln!', source: '2. Mose 32,11–14 und 34,1–10' },
    { at: 24800, text: 'Gott will mitten bei seinem Volk wohnen. Seine Wolke ist über dem Zelt.', source: '2. Mose 25,8 und 40,34' },
  ],
  finds: [
    { name: 'Wachtel', sprite: 'quail', at: 2000, text: 'Eine Wachtel! Am Abend kamen ganze Schwärme, und alle wurden satt.', source: '2. Mose 16,13' },
    { name: 'Krug', sprite: 'mannaJar', at: 5000, text: 'Ein Krug voll Manna! Er soll alle daran erinnern, wie Gott versorgt.', source: '2. Mose 16,32–34' },
    { name: 'Horn', sprite: 'horn', at: 10500, text: 'Ein Horn! Am Berg Sinai ertönt es immer lauter.', source: '2. Mose 19,16–19' },
    { name: 'Tafeln', sprite: 'tables', at: 14200, text: 'Zwei Tafeln aus Stein! Darauf stehen die Zehn Gebote.', source: '2. Mose 31,18' },
    { name: 'Ohrring', sprite: 'earring', at: 19400, text: 'Ein goldener Ohrring! Später schenkt das Volk sein Gold für Gottes Zelt.', source: '2. Mose 35,21–22' },
    { name: 'Lade', sprite: 'covenantArk', at: 24050, y: 8, text: 'Die Bundeslade! In dieser goldenen Truhe liegen die Tafeln.', source: '2. Mose 25,10–16' },
  ],
  questions: [
    {
      text: 'Alle haben Durst, und nirgends ist Wasser. Das Volk schimpft mit Mose. Was hilft?',
      answers: ['Gott um Hilfe bitten', 'Zurück nach Ägypten'], right: 0, parts: true,
      yes: { text: 'Richtig! Mose ruft zu Gott. Dann schlägt er mit dem Stab an den Felsen.', source: '2. Mose 17,4–6' },
      no: 'Noch nicht ganz: In Ägypten wart ihr Sklaven. Wer hat euch bis hierher versorgt?',
    },
    {
      text: 'Mose ist lange auf dem Berg. Die Leute machen ein Kalb aus Gold und beten es an. Machst du mit?',
      answers: ['Ja, alle tun es', 'Nein, nur Gott ist Gott'], right: 1,
      yes: { text: 'Richtig! Das erste Gebot sagt: Du sollst keine anderen Götter haben.', source: '2. Mose 20,3 und 32,1–6' },
      no: 'Noch nicht ganz: Nur weil alle mitmachen, ist es nicht richtig. Wer hat euch wirklich befreit?',
    },
  ],
  rescue: [
    { text: 'Was gibt Gott dem Volk jeden Morgen zu essen?', answers: ['Manna', 'Fische'], right: 0, source: '2. Mose 16,13–15' },
    { text: 'Wie viele Gebote stehen auf den Tafeln?', answers: ['Drei', 'Zehn'], right: 1, source: '2. Mose 34,28' },
    { text: 'Woher kommt das Wasser für das durstige Volk?', answers: ['Aus einem Felsen', 'Aus einem Brunnen'], right: 0, source: '2. Mose 17,6' },
  ],
  goal: { text: 'Geschafft! Gott hat sein Volk versorgt, ihm vergeben und wohnt jetzt mitten bei ihm.', source: '2. Mose 40,34–38' },
  treasure: [
    { text: 'In der Wüste gab Gott jeden Morgen Brot vom Himmel. Ohne das Manna wäre Israel verhungert.', source: '2. Mose 16,4' },
    { text: 'Jesus sagt: „Ich bin das Brot des Lebens.“ Wer zu ihm kommt, bekommt Leben, das nie aufhört.', source: 'Johannes 6,35.51' },
    { text: 'Israel hat den Bund gebrochen, und auch wir machen Fehler. Jesus starb für uns und schenkt uns einen neuen Bund.', source: 'Lukas 22,20 und Hebräer 8,6–12' },
  ],
  treasureSprite: 'bread',
  // Weit auseinander: Ein Hinweis bremst rund 850 Pixel lang, und gebremst springt man nicht über eine Reihe.
  sparks: [800, 1350, 5600, 7700, 8900, 10000, 15200, 16300, 18000, 18950],
  sparkName: 'Manna',
  ration: {
    enough: 15,
    full: { text: 'Dein Korb ist voll! Spring ab jetzt über das Manna.', source: '2. Mose 16,16–18' },
    tooMuch: { text: 'Zu viel! Der schwere Korb macht dich langsam, und morgen ist es verdorben.', source: '2. Mose 16,19–20' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 22900, kind: 'pull', sprite: 'spindle',
    hint: { text: 'Die Frauen spinnen bunte Wolle für Gottes Zelt! Tippe ganz schnell.', source: '2. Mose 35,25–26' },
    done: { text: 'Blau, Purpur und Rot: So wird das Zelt wunderschön.', source: '2. Mose 35,25' },
  }],
  tricks: [    { at: 2500, hint: 'Die große Wüste ist voller Schlangen und Skorpione! Manche sind schnell.', source: '5. Mose 8,15', parts: [
      { t: 76, kind: 'scorpion', roll: 1 }, { t: 114, kind: 'snake', roll: 5 }, { t: 152, kind: 'boulder' }, { t: 188, kind: 'scorpion', roll: 2 }, { t: 224, kind: 'snake', roll: 6 }, { t: 260, kind: 'thorns' },
    ] },
    { at: 5850, hint: 'Drei Tage lang kein Wasser! Weiter durch die heiße Wüste.', source: '2. Mose 15,22', parts: [
      { t: 76, kind: 'scorpion', roll: 4 }, { t: 112, pit: 18 }, { t: 158, kind: 'boulder' }, { t: 194, kind: 'scorpion', roll: 1 },
    ] },
    { at: 11050, hint: 'Der ganze Berg bebt! Steine rollen herunter.', source: '2. Mose 19,18', parts: [
      { t: 76, kind: 'rockfall', roll: 4 }, { t: 112, kind: 'boulder' }, { t: 148, kind: 'rockfall', roll: 2 }, { t: 184, kind: 'rock' }, { t: 220, kind: 'rockfall', roll: 5 }, { t: 256, kind: 'boulder' },
    ] },
    { at: 20600, hint: 'Früh am Morgen steigt Mose noch einmal hinauf! Jeder Felsen ist anders hoch.', source: '2. Mose 34,4', parts: [
      { t: 80, pit: 130 }, { t: 94, step: 20, y: 116 }, { t: 134, step: 18, y: 88 }, { t: 174, step: 19, y: 124 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'scorpion'],
    ['rock', 'boulder', 'bush', 'rockfall'],
    ['rock', 'boulder', 'thorns', 'scorpion'],
  ],
  extra: {
    at: [24900, 25500], title: 'Die Felsspalte', length: 6600, from: 9700, hero: 'hero', obstacles: ['rock', 'boulder', 'rockfall'],
    platforms: [{ at: 2510, w: 280, y: 84 }, { at: 2850, w: 360, y: 44 }],
    finds: [{ name: 'Gottes Güte', sprite: 'smallCloud', at: 3000, y: 8, text: 'Gottes Güte zieht vorüber! Seine Hand deckt Mose zu, bis er vorbei ist.', source: '2. Mose 33,19.22' }],
    story: [
      { at: 0, text: 'Geheimer Weg gefunden! Mose bittet Gott: Lass mich deine Herrlichkeit sehen!', source: '2. Mose 33,18' },
      { at: 2200, text: 'Gott stellt Mose in eine Felsspalte. Spring hinauf!', source: '2. Mose 33,21–22' },
    ],
    done: { text: 'Gott ruft: Der HERR ist barmherzig, gnädig, geduldig und voller Treue!', source: '2. Mose 34,6' },
  },
}
