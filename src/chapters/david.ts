import type { Chapter } from '../chapter.ts'

export const VALLEY = 8000
export const KINGDOM = 17000
export const GIANT = 18300
export const ARK_HOME = 21900
export const THRONE = 26000

export const david: Chapter = {
  number: 12,
  title: 'David',
  scene: 'David läuft nach rechts, von der Schafweide durch das Tal mit Goliat bis nach Jerusalem',
  sections: [{ name: 'Hirte', end: VALLEY }, { name: 'Tal', end: KINGDOM }, { name: 'König', end: THRONE }],
  intro: [
    { text: 'Gott sucht einen neuen König für Israel. Samuel besucht dafür Isai und seine Söhne in Bethlehem.', source: '1. Samuel 16,1–5' },
    { text: 'Die Brüder sind groß und stark. Aber Gott sagt: Menschen sehen auf das Äußere, ich sehe das Herz.', source: '1. Samuel 16,6–10' },
    { text: 'Der Jüngste hütet draußen die Schafe: David! Ihn hat Gott ausgesucht.', source: '1. Samuel 16,11–13', action: 'Tippe, um David mit Öl zu salben' },
    { text: 'Beim Riesen Goliat zählt der richtige Moment. Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'David passt gut auf die Schafe seines Vaters auf.', source: '1. Samuel 17,15' },
    { at: 5700, text: 'Wenn König Saul traurig ist, spielt David für ihn auf der Harfe.', source: '1. Samuel 16,23' },
    { at: VALLEY, text: 'Krieg! Der Riese Goliat lacht Israel und seinen Gott aus.', source: '1. Samuel 17,4–11.45' },
    { at: 9900, text: 'Vierzig Tage lang traut sich keiner gegen ihn.', source: '1. Samuel 17,16.24' },
    { at: 13500, text: 'David sagt: Gott hat mich vor Löwe und Bär gerettet. Er hilft mir auch jetzt!', source: '1. Samuel 17,34–37' },
    { at: 15600, text: 'David hat fünf glatte Steine aus dem Bach und seine Schleuder.', source: '1. Samuel 17,40' },
    { at: KINGDOM, text: 'David ruft: Du hast Schwert und Spieß. Aber ich komme im Namen des HERRN!', source: '1. Samuel 17,45' },
    { at: 19200, text: 'Viele Jahre später wird David König über ganz Israel.', source: '2. Samuel 5,1–5' },
    { at: ARK_HOME, text: 'David holt die Bundeslade nach Jerusalem und tanzt vor Freude!', source: '2. Samuel 6,12–15' },
    { at: 24800, text: 'Gott verspricht David: Dein Königreich soll für immer bestehen. Das ist der Bund mit David.', source: '2. Samuel 7,12–16' },
  ],
  finds: [
    { name: 'Stab', sprite: 'staff', at: 1800, text: 'Ein Hirtenstab! David singt später: „Der HERR ist mein Hirte.“', source: 'Psalm 23,1.4' },
    { name: 'Harfe', sprite: 'harp', at: 5000, text: 'Eine Harfe! Viele Lieder von David stehen in der Bibel, in den Psalmen.', source: '1. Samuel 16,18.23' },
    { name: 'Käse', sprite: 'cheese', at: 10500, text: 'Käse! Eigentlich soll David nur Essen zu den Soldaten bringen.', source: '1. Samuel 17,17–18' },
    { name: 'Schleuder', sprite: 'sling', at: 14200, text: 'Die Schleuder! Nur sie und seinen Hirtenstab nimmt David mit zu Goliat.', source: '1. Samuel 17,40' },
    { name: 'Krone', sprite: 'crown', at: 19500, text: 'Die Krone! David war dreißig Jahre alt, als er König wurde.', source: '2. Samuel 5,4' },
    { name: 'Haus', sprite: 'house', at: 24050, y: 8, text: 'Ein Haus! David will eins für Gott bauen. Aber Gott sagt: Ich baue dir ein Haus!', source: '2. Samuel 7,1–11' },
  ],
  questions: [
    {
      text: 'Davids Brüder sind älter und größer. Warum hat Gott gerade David ausgesucht?',
      answers: ['Gott sieht sein Herz', 'Er ist der Stärkste'], right: 0,
      yes: { text: 'Richtig! Gott sieht, was in uns ist. Darauf kommt es an.', source: '1. Samuel 16,7' },
      no: 'Noch nicht ganz: David ist der Kleinste. Worauf schaut Gott, wenn Menschen nur das Äußere sehen?',
    },
    {
      text: 'Saul gibt David seine schwere Rüstung. Darin kann er kaum laufen. Was macht David?',
      answers: ['Er behält sie lieber an', 'Er zieht sie aus und vertraut Gott'], right: 1,
      yes: { text: 'Richtig! David geht ohne Rüstung los. Gott ist sein Schutz.', source: '1. Samuel 17,38–40' },
      no: 'Noch nicht ganz: Wer hat David geholfen, als der Löwe und der Bär kamen?',
    },
  ],
  rescue: [
    { text: 'Was spielt David für König Saul?', answers: ['Trommel', 'Harfe'], right: 1, source: '1. Samuel 16,23' },
    { text: 'Wie viele Steine nimmt David aus dem Bach?', answers: ['Fünf', 'Zwölf'], right: 0, source: '1. Samuel 17,40' },
    { text: 'Vor welchen Tieren hat Gott David gerettet?', answers: ['Vor Wolf und Schlange', 'Vor Löwe und Bär'], right: 1, source: '1. Samuel 17,37' },
  ],
  goal: { text: 'Geschafft! Gott hat aus einem Hirtenjungen einen König gemacht.', source: '2. Samuel 7,8–9' },
  treasure: [
    { text: 'Gott hat David versprochen: Einer aus deiner Familie wird für immer König sein.', source: '2. Samuel 7,12–16' },
    { text: 'Viele Jahre später sagt ein Engel zu Maria: Jesus bekommt den Thron von David. Sein Reich hört nie auf!', source: 'Lukas 1,31–33' },
    { text: 'David beschützte seine Schafe. Jesus ist der gute Hirte: Er gab sogar sein Leben für uns und lebt für immer.', source: 'Johannes 10,11 und Offenbarung 1,18' },
  ],
  treasureSprite: 'crown',
  sling: {
    at: GIANT,
    hint: { text: 'Goliat! Ziel auf seine Stirn. Tippe, wenn der Ring genau dort ist.', source: '1. Samuel 17,48–49' },
    miss: { text: 'Daneben! Bleib ruhig und warte auf den richtigen Moment.', source: '1. Samuel 17,40' },
    hit: { text: 'Getroffen! Der Riese fällt um. Nicht mit Schwert oder Spieß hat Gott geholfen.', source: '1. Samuel 17,47–50' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  tricks: [    { at: 2900, hint: 'Löwe und Bär wollen ein Schaf holen! David läuft ihnen nach.', source: '1. Samuel 17,34–35', parts: [
      { t: 76, kind: 'lionRun', roll: 3 }, { t: 116, kind: 'bear', roll: 1 }, { t: 156, kind: 'lionRun', roll: 6 }, { t: 198, kind: 'boulder' },
    ] },
    { at: 8550, hint: 'David bringt seinen Brüdern Korn, Brot und Käse ins Lager.', source: '1. Samuel 17,17–20', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'cart', roll: 3 }, { t: 148, kind: 'sack' }, { t: 183, kind: 'boulder' },
    ] },
    { at: 11700, hint: 'Fünf glatte Steine aus dem Bach! Spring von Stein zu Stein.', source: '1. Samuel 17,40', parts: [
      { t: 80, pit: 130 }, { t: 95, step: 18, y: 130 }, { t: 134, step: 18, y: 110 }, { t: 174, step: 18, y: 130 },
    ] },
    { at: 14650, hint: 'Alle Soldaten fliehen vor Goliat! Nur David läuft weiter.', source: '1. Samuel 17,24', parts: [
      { t: 76, kind: 'boulder' }, { t: 112, kind: 'cart', roll: 4 }, { t: 147, kind: 'rock' }, { t: 183, kind: 'jars' },
    ] },
    { at: 20100, hint: 'David tanzt mit ganzer Kraft vor Gott! Hoch, kurz, kurz, hoch, kurz. Und noch einmal!', source: '2. Samuel 6,14', parts: [
      { t: 76, kind: 'boulder' }, { t: 114, kind: 'jar' }, { t: 147, kind: 'jar' }, { t: 184, kind: 'boulder' }, { t: 222, kind: 'jar' }, { t: 258, kind: 'boulder' }, { t: 296, kind: 'jar' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'sheep', 'lionRun'],
    ['rock', 'bush', 'boulder', 'thorns', 'rockfall'],
    ['jars', 'boulder', 'bush', 'cart', 'banner'],
  ],
  extra: {
    at: [6900], title: 'Davids Lied', length: 99999, from: -9000, pace: [{ at: 0, speed: 5.5 }],
    verse: [['Der HERR', 'Der König'], ['ist', 'war'], ['mein', 'kein'], ['Hirte;', 'Feind;'], ['mir wird', 'dir wird'], ['nichts', 'alles'], ['mangeln.', 'gehören.']],
    story: [{ at: 0, text: 'Merke dir den Vers!', source: 'Psalm 23,1' }],
    done: { text: 'David singt: „Der HERR ist mein Hirte; mir wird nichts mangeln.“', source: 'Psalm 23,1' },
  },
}
