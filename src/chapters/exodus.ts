import type { Chapter } from '../chapter.ts'

/** Strecke, an der ein Abschnitt beginnt. */
export const DESERT = 7000
export const SEA = 17000
export const STUCK = 27000
export const END = 31000

export const exodus: Chapter = {
  number: 8,
  title: 'Auszug',
  scene: 'Mose führt das Volk Israel nach rechts',
  sections: [{ name: 'Ägypten', end: DESERT }, { name: 'Wüste', end: SEA }, { name: 'Meer', end: END }],
  // Die Gespräche sind frei erzählt, die Stelle nennt den Hintergrund.
  intro: [
    { text: 'Ägypten, vor langer Zeit. Das Volk Israel muss für den Pharao als Sklaven schuften und Ziegel machen.', source: '2. Mose 1,13–14' },
    { who: 'Mose', text: 'Heute Nacht befreit uns Gott! Streicht das Blut des Lammes an die Tür. Dann seid ihr geschützt.', source: '2. Mose 12,7.13', action: 'Tippe auf die Tür' },
    { who: 'Mose', text: 'Der Pharao lässt uns endlich gehen. Wir brechen sofort auf!', source: '2. Mose 12,31' },
    { who: 'Frau', text: 'Aber wohin gehen wir, Mose?', source: '' },
    { who: 'Mose', text: 'In das gute Land, das Gott uns versprochen hat. Er zeigt uns den Weg.', source: '2. Mose 3,8 und 13,21' },
    { text: 'Bring das Volk sicher durch das Meer. Spring unterwegs nach diesen sechs Dingen!', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Passahnacht. Das Blut an den Türpfosten schützt Israels Häuser. Jetzt brecht ihr auf!', source: '2. Mose 12' },
    { at: 2500, text: 'Unter hohen Vögeln durchlaufen, über tiefe springen.', source: '2. Mose 12,31–42' },
    { at: DESERT, text: 'Eine Feuersäule leuchtet euch in der Nacht voran.', source: '2. Mose 13,21' },
    { at: DESERT + 1500, text: 'Der Pharao bereut es und jagt euch nach. Wer stolpert, verliert Vorsprung!', source: '2. Mose 14,5–9' },
    { at: SEA, text: 'Auf trockenem Boden mitten durchs Meer. Die Wolke steht zwischen euch und dem Heer.', source: '2. Mose 14,19–22' },
    { at: SEA + 2500, text: 'Die Streitwagen folgen euch ins Meer.', source: '2. Mose 14,23' },
    { at: STUCK, text: 'Im Morgengrauen stoßen die Räder von den Wagen. Gleich seid ihr drüben!', source: '2. Mose 14,24–25' },
  ],
  finds: [
    { name: 'Brot', sprite: 'bread', at: 1700, text: 'Flaches Brot! Ihr musstet so schnell los, dass der Teig nicht aufgehen konnte.', source: '2. Mose 12,34.39' },
    { name: 'Silber', sprite: 'cup', at: 3000, text: 'Ein Silberbecher! Die Ägypter gaben Israel Silber und Gold mit.', source: '2. Mose 12,35–36' },
    { name: 'Kleid', sprite: 'cloak', at: 4300, text: 'Ein Kleid für die Reise! Auch Kleidung bekam Israel von den Ägyptern.', source: '2. Mose 12,35' },
    { name: 'Kiste', sprite: 'chest', at: 10800, text: 'Josefs Kiste! Mose nahm Josefs Gebeine mit, wie es ihm versprochen war.', source: '2. Mose 13,19' },
    { name: 'Lamm', sprite: 'lamb', at: 14700, text: 'Ein Lamm! Das Volk nahm viele Schafe und Rinder mit.', source: '2. Mose 12,38' },
    { name: 'Tamburin', sprite: 'drum', at: 23000, text: 'Mirjams Tamburin! Damit feiert sie bald die Rettung.', source: '2. Mose 15,20' },
  ],
  questions: [
    {
      text: 'Zwei Wege! Auf dem kurzen Weg droht Krieg. Auf dem langen Weg leuchtet Gottes Feuersäule. Wohin gehst du?',
      answers: ['Den kurzen Weg', 'Der Feuersäule nach'], right: 1,
      yes: { text: 'Richtig! Gott führt euch auf dem sicheren Umweg durch die Wüste.', source: '2. Mose 13,17–18.21' },
      no: 'Noch nicht ganz: Bei einem Krieg würde das Volk vor Angst umkehren. Überlege noch einmal!',
    },
    {
      text: 'Vor euch das Meer, hinter euch das Heer. Alle haben Angst. Was tust du, Mose?',
      answers: ['Gott vertrauen, Stab heben', 'Zurück zum Pharao'], right: 0,
      yes: { text: 'Richtig! „Fürchtet euch nicht, stehet fest.“ Der HERR treibt das Meer mit starkem Ostwind zurück.', source: '2. Mose 14,13.21' },
      no: 'Noch nicht ganz: Dort wärt ihr wieder Sklaven. Gott hat euch Rettung versprochen. Überlege noch einmal!',
      parts: true,
    },
  ],
  goal: { text: 'Frei! Ihr seid sicher am anderen Ufer. Doch was glänzt da? Ein Schatz!', source: '2. Mose 14,29' },
  treasure: [
    { text: 'Weißt du noch? Das Blut des Lammes an der Tür hat Israel in der Passahnacht beschützt.', source: '2. Mose 12,13' },
    { text: 'Viele Jahre später zeigt Johannes der Täufer auf Jesus und sagt: „Siehe, das ist Gottes Lamm, welches der Welt Sünde trägt!“', source: 'Johannes 1,29' },
    { text: 'Jesus gab sein Leben für uns. So wie Gott Israel aus Ägypten befreite, macht Jesus uns frei von Schuld und Tod.', source: '1. Korinther 5,7' },
  ],
  treasureSprite: 'lamb',
  tricks: [
    { at: 5300, hint: 'Tücher hängen über der Gasse! Tippe nur ganz kurz für einen kleinen Sprung.', parts: [
      { t: 76, kind: 'bricks' }, { t: 74, kind: 'banner', hang: 30 }, { t: 122, kind: 'jars' }, { t: 160, kind: 'banner' },
    ] },
    { at: 8650, hint: 'Aufbruch in die Wüste! Skorpione und Risse im Boden.', parts: [
      { t: 76, kind: 'scorpion', roll: 2 }, { t: 112, pit: 20 }, { t: 160, kind: 'boulder' }, { t: 196, kind: 'scorpion', roll: 5 },
    ] },
    { at: 12000, hint: 'Risse im Wüstenboden! Spring von Insel zu Insel.', parts: [
      { t: 76, pit: 22 }, { t: 120, pit: 20 }, { t: 166, kind: 'boulder' },
    ] },
    { at: 15200, hint: 'Der Weg bricht ab! Die Felsen geben nach, spring sofort weiter.', parts: [
      { t: 80, pit: 92 }, { t: 92, step: 22, y: 114, lift: -14 }, { t: 134, step: 22, y: 104, lift: -14 },
    ] },
    { at: 19750, hint: 'Zwischen den Wasserwänden! Korallen, Risse und Fische im Wechsel.', parts: [
      { t: 76, kind: 'tallCoral' }, { t: 112, pit: 16 }, { t: 156, kind: 'fish', hop: 1 }, { t: 191, kind: 'coral' }, { t: 226, pit: 22 }, { t: 276, kind: 'tallCoral' },
    ] },
    { at: 24400, hint: 'Springende Fische! Unter den hohen durch, über die tiefen springen.', parts: [
      { t: 76, kind: 'fish', hop: 0 }, { t: 116, kind: 'fish', hop: 1 }, { t: 154, kind: 'tallCoral' }, { t: 196, kind: 'fish', hop: 1 },
    ] },
    { at: 27600, hint: 'Das andere Ufer ist nah! Die Felsen heben dich hinauf.', parts: [
      { t: 80, pit: 144 }, { t: 92, step: 28, y: 120, lift: 36 }, { t: 142, step: 28, y: 80, lift: 36 }, { t: 192, step: 24, y: 110 }, { t: 262, kind: 'tallCoral' },
    ] },
  ],
  obstacles: [
    ['jar', 'jars', 'bricks', 'pillar', 'bird', 'banner'],
    ['bush', 'rock', 'boulder', 'bird', 'scorpion'],
    ['coral', 'tallCoral', 'fish', 'fish'],
  ],
  chase: {
    from: [DESERT + 1500, SEA + 2500], until: STUCK,
    caught: 'Die Streitwagen haben euch eingeholt. Weiter geht es am letzten Kontrollpunkt.',
  },
  extra: {
    at: [26750], title: 'Die Wagen kommen!', length: 8800, from: 17800, obstacles: ['coral', 'tallCoral'],
    chase: { from: [200, 2700, 5200], until: 8000, caught: 'Die Streitwagen haben euch eingeholt. Gleich noch einmal!' },
    story: [{ at: 0, text: 'Die Ägypter jagen euch mitten ins Meer nach. Dreimal wird es knapp!', source: '2. Mose 14,23' }],
    tricks: [
      { at: 1000, hint: 'Eins von drei! Die Wagen jagen heran.', parts: [
        { t: 76, kind: 'coral' }, { t: 114, kind: 'tallCoral' }, { t: 152, pit: 18 }, { t: 196, kind: 'coral' },
      ] },
      { at: 3500, hint: 'Zwei von drei! Unter den hohen Fischen durch, über die tiefen springen.', parts: [
        { t: 76, kind: 'fish', hop: 1 }, { t: 110, pit: 20 }, { t: 158, kind: 'tallCoral' }, { t: 194, kind: 'fish', hop: 0 },
      ] },
      { at: 6000, hint: 'Drei von drei! Noch einmal alles geben.', parts: [
        { t: 76, kind: 'coral' }, { t: 111, pit: 14 }, { t: 154, kind: 'tallCoral' }, { t: 189, pit: 22 }, { t: 240, kind: 'coral' },
      ] },
    ],
    done: { text: 'Mose sagt: Habt keine Angst! Der HERR kämpft für euch.', source: '2. Mose 14,13–14' },
  },
}
