import type { Chapter } from '../chapter.ts'

export const BABYLON = 5000
export const STATUE = 9900
export const FURNACE = 13500
export const OLD = 15600
export const DEN = 17000
export const DAYLIGHT = 18950
export const HOPE = 26000

export const daniel: Chapter = {
  number: 16,
  title: 'Daniel',
  scene: 'Daniel läuft nach rechts, vom zerstörten Jerusalem nach Babylon, durch die Löwengrube und wieder ans Licht',
  sections: [{ name: 'Verschleppt', end: 8000 }, { name: 'Babylon', end: DEN }, { name: 'Löwengrube', end: HOPE }],
  intro: [
    { text: 'Israel hat lange nicht auf Gott gehört. Nun besiegt König Nebukadnezar die Stadt Jerusalem.', source: 'Daniel 1,1–2 und 2. Könige 24,18–20' },
    { text: 'Daniel ist noch jung. Er muss mit nach Babylon, ganz weit weg von zu Hause.', source: 'Daniel 1,3–6' },
    { text: 'Auch dort betet Daniel. Dreimal am Tag, am offenen Fenster in Richtung Jerusalem.', source: 'Daniel 6,11', action: 'Tippe zum Beten' },
    { text: 'Bei den Löwen wird geschlichen, nicht gesprungen. Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Daniel und seine drei Freunde müssen den langen Weg nach Babylon gehen.', source: 'Daniel 1,3–7' },
    { at: 5700, text: 'Babylon ist riesig! Daniel lernt alles, was man beim König wissen muss.', source: 'Daniel 1,4–5.17' },
    { at: 6900, text: 'Der König hat einen Traum. Niemand kann ihm sagen, was er bedeutet.', source: 'Daniel 2,1–11' },
    { at: 8000, text: 'Der Traum sagt: Königreiche kommen und gehen. Aber Gottes Reich bleibt für immer.', source: 'Daniel 2,31–45' },
    { at: STATUE, text: 'Alle sollen ein goldenes Standbild anbeten. Daniels Freunde sagen Nein!', source: 'Daniel 3,1–18' },
    { at: FURNACE, text: 'Sie werden in den Feuerofen geworfen. Aber Gott rettet sie, kein Haar ist verbrannt!', source: 'Daniel 3,19–27' },
    { at: OLD, text: 'Daniel ist alt geworden. König Darius vertraut ihm. Andere wollen ihn loswerden und stellen ihm eine Falle.', source: 'Daniel 6,2–10' },
    { at: DEN, text: 'Daniel ist in der Löwengrube. Oben liegt ein großer Stein auf der Öffnung.', source: 'Daniel 6,17–18' },
    { at: DAYLIGHT, text: 'Früh am Morgen ruft der König: Daniel, hat Gott dich gerettet? Ja, er lebt!', source: 'Daniel 6,20–24' },
    { at: 20200, text: 'König Darius schreibt an alle Völker: Daniels Gott lebt und bleibt für immer!', source: 'Daniel 6,26–28' },
    { at: 23000, text: 'Daniel liest beim Propheten Jeremia: Nach siebzig Jahren bringt Gott uns wieder nach Hause!', source: 'Daniel 9,2 und Jeremia 29,10' },
    { at: 25000, text: 'Gott verspricht: Ich schließe mit euch einen neuen Bund.', source: 'Jeremia 31,31' },
  ],
  finds: [
    { name: 'Gemüse', sprite: 'vegetables', at: 1800, text: 'Gemüse! Daniel will sich mit dem Essen des Königs nicht unrein machen. Und er bleibt kerngesund.', source: 'Daniel 1,8–16' },
    { name: 'Tontafel', sprite: 'cuneiform', at: 5000, text: 'Eine Tontafel mit Keilschrift! Daniel muss eine ganz neue Sprache lernen.', source: 'Daniel 1,4' },
    { name: 'Standbild', sprite: 'statue', at: 10500, text: 'Ein Standbild aus Gold! Es ist fast dreißig Meter hoch, aber es kann niemandem helfen.', source: 'Daniel 3,1.18' },
    { name: 'Feuer', sprite: 'flame', at: 14500, text: 'Feuer! Der König sieht im Ofen nicht drei, sondern vier Männer. Gott hat seinen Engel geschickt.', source: 'Daniel 3,24–28' },
    { name: 'Siegelring', sprite: 'ring', at: 19500, text: 'Der Siegelring des Königs! Damit war der Stein auf der Grube versiegelt.', source: 'Daniel 6,18' },
    { name: 'Rolle', sprite: 'scroll', at: 24050, y: 8, text: 'Eine Schriftrolle! Gott sagt: Ich schreibe mein Gesetz in euer Herz.', source: 'Jeremia 31,33' },
  ],
  questions: [
    {
      text: 'Der König will wissen, was er geträumt hat und was es bedeutet. Woher weiß Daniel das?',
      answers: ['Er bittet Gott darum', 'Er denkt sich etwas aus'], right: 0,
      yes: { text: 'Richtig! Daniel betet mit seinen Freunden. In der Nacht zeigt Gott ihm alles.', source: 'Daniel 2,17–23' },
      no: 'Noch nicht ganz: Mit Raten kommt hier keiner weiter. Wer kennt alle Geheimnisse?',
    },
    {
      text: 'Ein neues Gesetz: Dreißig Tage lang darf man nur den König um etwas bitten. Was macht Daniel?',
      answers: ['Er hört auf zu beten', 'Er betet weiter wie immer'], right: 1, parts: true,
      yes: { text: 'Richtig! Dafür kommt er zu den Löwen. Aber Gott lässt ihn nicht allein.', source: 'Daniel 6,8–17' },
      no: 'Noch nicht ganz: Was war Daniel sein Leben lang das Wichtigste?',
    },
  ],
  rescue: [
    { text: 'Was essen Daniel und seine Freunde?', answers: ['Das Essen des Königs', 'Gemüse'], right: 1, source: 'Daniel 1,12' },
    { text: 'Wie viele Männer sieht der König im Feuerofen?', answers: ['Vier', 'Zehn'], right: 0, source: 'Daniel 3,25' },
    { text: 'Was tut Gott in der Löwengrube?', answers: ['Er lässt die Löwen einschlafen', 'Sein Engel hält den Löwen das Maul zu'], right: 1, source: 'Daniel 6,23' },
  ],
  goal: { text: 'Geschafft! Gott war immer bei Daniel, in der Fremde und sogar bei den Löwen.', source: 'Daniel 6,23' },
  treasure: [
    { text: 'Gott hat einen neuen Bund versprochen: Er vergibt die Schuld und schreibt sein Wort ins Herz.', source: 'Jeremia 31,31–34' },
    { text: 'Daniel sah einen, der wie ein Mensch war. Sein Reich vergeht nie. Jesus sagt: Das bin ich!', source: 'Daniel 7,13–14 und Markus 14,61–62' },
    { text: 'Auch vor dem Grab von Jesus lag ein Stein. Er starb am Kreuz und lebt! Durch ihn gilt der neue Bund.', source: 'Matthäus 27,60; 28,5–6 und Lukas 22,20' },
  ],
  treasureSprite: 'heart',
  sneak: {
    from: 17700, to: 18650,
    hint: { text: 'Die Löwen schlafen. Wacht einer auf? Dann gedrückt halten und stehen bleiben!', source: 'Daniel 6,17' },
    warn: { text: 'Ein Löwe wacht auf! Halten und nicht bewegen!', source: '' },
    caught: { text: 'Er hat dich gehört! Aber Gott hält ihm das Maul zu.', source: 'Daniel 6,23' },
    done: { text: 'Geschafft! Gott hat seinen Engel geschickt. Kein Löwe hat Daniel etwas getan.', source: 'Daniel 6,23' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  tricks: [    { at: 2900, hint: 'An den Flüssen von Babylon! Spring von Stein zu Stein.', source: 'Psalm 137,1', parts: [
      { t: 78, pit: 162 }, { t: 92, step: 16, y: 122 }, { t: 130, step: 16, y: 88 }, { t: 168, step: 16, y: 62 }, { t: 208, step: 14, y: 118 },
    ] },
    { at: 8550, hint: 'Daniel geht zum König und bittet um Zeit! Quer durch die Stadt.', source: 'Daniel 2,16', parts: [
      { t: 76, kind: 'cart', roll: 4 }, { t: 112, kind: 'banner' }, { t: 146, kind: 'bricks' }, { t: 181, kind: 'cart', roll: 2 },
    ] },
    { at: 11700, hint: 'Der Ofen ist siebenmal heißer als sonst! Manche Flammen kommen dir entgegen.', source: 'Daniel 3,19', parts: [
      { t: 76, kind: 'blaze' }, { t: 109, kind: 'blaze', roll: 4 }, { t: 147, kind: 'blaze' }, { t: 179, kind: 'blaze', roll: 2 }, { t: 216, kind: 'blaze', roll: 5 },
    ] },
    { at: 14950, hint: 'Dreimal am Tag betet Daniel! Drei hohe Sprünge, ganz ruhig im Takt.', source: 'Daniel 6,11', parts: [
      { t: 76, kind: 'boulder' }, { t: 116, kind: 'boulder' }, { t: 156, kind: 'boulder' },
    ] },
    { at: 20600, hint: 'Der Brief des Königs geht an alle Völker! Unter den Tüchern nicht springen.', source: 'Daniel 6,26', parts: [
      { t: 76, kind: 'boulder' }, { t: 113, kind: 'cart', roll: 5 }, { t: 150, kind: 'banner' }, { t: 183, pit: 18 }, { t: 226, kind: 'boulder' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'cart'],
    ['boulder', 'jars', 'bricks', 'banner'],
    ['cart', 'jars', 'boulder', 'bricks'],
  ],
  extra: {
    at: [7400], title: 'Daniels Dank', length: 99999, from: 27500, pace: [{ at: 0, speed: 5.5 }],
    verse: [['Gepriesen', 'Vergessen'], ['sei', 'war'], ['der Name', 'das Gold'], ['Gottes', 'des Königs'], ['von Ewigkeit', 'von gestern'], ['zu Ewigkeit!', 'bis morgen!']],
    story: [{ at: 0, text: 'Merke dir den Vers!', source: 'Daniel 2,20' }],
    done: { text: 'Gott hat Daniel nachts den Traum gezeigt. Darum lobt und dankt er ihm.', source: 'Daniel 2,19–23' },
  },
}
