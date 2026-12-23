import type { Chapter } from '../chapter.ts'

export const JORDAN = 8000
export const LAST_DAY = 17000
export const FALL = 26000
/** Hier beginnt jeder der sieben Tage vor Jericho. */
export const DAYS = [9900, 11200, 12700, 13700, 14800, 15900, LAST_DAY]

export const jericho: Chapter = {
  number: 10,
  title: 'Jericho',
  scene: 'Josua läuft nach rechts, durch den Jordan und an der Stadtmauer von Jericho entlang',
  sections: [{ name: 'Jordan', end: JORDAN }, { name: 'Sechs Tage', end: LAST_DAY }, { name: 'Der siebte Tag', end: FALL }],
  intro: [
    { text: 'Nach Mose führt Josua das Volk. Hinter dem Fluss Jordan liegt das versprochene Land.', source: '5. Mose 34,9 und Josua 1,1–2' },
    { text: 'Zwei Kundschafter sind in Jericho in Gefahr. Rahab versteckt sie auf ihrem Dach unter Flachs.', source: 'Josua 2,1–6', action: 'Tippe für mehr Flachs' },
    { text: 'Rahab sagt: Euer Gott ist Gott im Himmel und auf der Erde. Bitte rettet meine Familie!', source: 'Josua 2,9–13' },
    { text: 'Zieh sieben Tage um Jericho. Jeden Tag wird der Weg voller! Finde diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Gott sagt zu Josua: Sei mutig! Ich bin bei dir, wohin du auch gehst.', source: 'Josua 1,9' },
    { at: 5700, text: 'Die Kundschafter sind zurück. Morgen geht es über den Jordan!', source: 'Josua 2,23–24 und 3,5' },
    { at: JORDAN, text: 'Alle gehen trocken durch den Fluss. In der Mitte stehen Priester mit der Bundeslade.', source: 'Josua 3,17' },
    { at: DAYS[0], text: 'Tag 1: Eine Runde um die Stadt. Alle sind still, nur die Hörner blasen.', source: 'Josua 6,3–11' },
    ...DAYS.slice(1, 6).map((at, i) => ({ at, text: `Tag ${i + 2}: Wieder eine Runde. ${['Die Mauer steht noch.', 'Alle schweigen.', 'Die Hörner blasen.', 'Nichts bewegt sich.', 'Morgen ist der siebte Tag!'][i]}`, source: 'Josua 6,12–14' })),
    { at: LAST_DAY, text: 'Tag 7: Heute geht es siebenmal um die Stadt!', source: 'Josua 6,15' },
    { at: 23800, text: 'Die letzte Runde! Gleich blasen die Hörner, und dann rufen alle laut.', source: 'Josua 6,16' },
  ],
  finds: [
    { name: 'Buch', sprite: 'scroll', at: 1800, text: 'Das Buch mit Gottes Worten! Josua soll jeden Tag darin lesen.', source: 'Josua 1,8' },
    { name: 'Flachs', sprite: 'flax', at: 5000, text: 'Flachs! Unter solchen Stängeln waren die Kundschafter versteckt.', source: 'Josua 2,6' },
    { name: 'Steine', sprite: 'stones', at: 9300, text: 'Steine aus dem Jordan! Zwölf davon sollen immer an dieses Wunder erinnern.', source: 'Josua 4,1–7' },
    { name: 'Korn', sprite: 'grain', at: 10600, text: 'Korn aus dem neuen Land! Ab jetzt braucht das Volk kein Manna mehr.', source: 'Josua 5,11–12' },
    { name: 'Horn', sprite: 'horn', at: 14200, text: 'Ein Widderhorn! Sieben Priester blasen solche Hörner vor der Bundeslade.', source: 'Josua 6,4' },
    { name: 'Schnur', sprite: 'cord', at: 24500, text: 'Eine rote Schnur! Sie hängt an Rahabs Fenster. Wer in ihrem Haus ist, wird gerettet.', source: 'Josua 2,18–19' },
  ],
  questions: [
    {
      text: 'Der Jordan ist voll Wasser, und eine Brücke gibt es nicht. Gott sagt: Geht los! Was tust du?',
      answers: ['Lieber umkehren', 'Gott vertrauen, losgehen'], right: 1, parts: true,
      yes: { text: 'Richtig! Als die Priester mit den Füßen ins Wasser treten, bleibt der Fluss stehen.', source: 'Josua 3,13–16' },
      no: 'Noch nicht ganz: Gott hat euch das Land versprochen. Hat er euch schon einmal durchs Wasser geführt?',
    },
    {
      text: 'Sechs Tage seid ihr um Jericho gezogen, und die Mauer steht noch immer. Was tust du?',
      answers: ['Weitergehen, wie Gott sagt', 'Aufgeben'], right: 0,
      yes: { text: 'Richtig! Josua vertraut Gott, auch wenn er noch nichts sieht.', source: 'Josua 6,15 und Hebräer 11,30' },
      no: 'Noch nicht ganz: Gott hat gesagt, was am siebten Tag geschieht. Hält er, was er verspricht?',
    },
  ],
  rescue: [
    { text: 'Wer versteckt die zwei Kundschafter?', answers: ['Rut', 'Rahab'], right: 1, source: 'Josua 2,1–4' },
    { text: 'Wie oft zieht das Volk am siebten Tag um die Stadt?', answers: ['Siebenmal', 'Einmal'], right: 0, source: 'Josua 6,15' },
    { text: 'Was hängt an Rahabs Fenster?', answers: ['Eine Lampe', 'Eine rote Schnur'], right: 1, source: 'Josua 2,18' },
  ],
  goal: { text: 'Alle rufen laut, und die Mauer stürzt ein! Rahab und ihre Familie sind gerettet.', source: 'Josua 6,20–25' },
  treasure: [
    { text: 'Rahab kam aus einem fremden Volk und hatte vieles falsch gemacht. Aber sie vertraute Gott und wurde gerettet.', source: 'Josua 2,11 und Hebräer 11,31' },
    { text: 'Viele Jahre später wird Jesus geboren. In der Liste seiner Vorfahren steht auch Rahab!', source: 'Matthäus 1,5' },
    { text: 'Josua und Jesus sind derselbe Name: „Der HERR rettet.“ Jesus gab sein Leben und rettet alle, die ihm vertrauen.', source: 'Matthäus 1,21 und Johannes 3,16' },
  ],
  treasureSprite: 'cord',
  rounds: DAYS,
  deeds: [{
    at: 25380, kind: 'catch', items: [{ skip: 'horn' }, { skip: 'horn' }, { skip: 'horn' }, { skip: 'horn' }, 'song'],
    hint: { text: 'Pst, noch still! Tippe erst nach dem vierten Horn, wenn die Noten im Ring sind.', source: 'Josua 6,10.16' },
    miss: { text: 'Noch nicht! Ruft erst, wenn Josua es sagt.', source: 'Josua 6,10' },
    done: { text: 'Ruft laut! Gott hat euch die Stadt gegeben.', source: 'Josua 6,16' },
  }],
  tricks: [    { at: 2500, hint: 'Hinunter zum Jordan! Spring auf den Felsen. Unter den Ranken nur laufen.', source: 'Josua 3,1', parts: [
      { t: 80, pit: 70 }, { t: 98, step: 20, y: 104 }, { t: 186, kind: 'vine' }, { t: 220, kind: 'boulder' }, { t: 256, kind: 'rockfall', roll: 4 }, { t: 291, kind: 'vine' },
    ] },
    { at: 11700, hint: 'Sieben Priester mit Hörnern gehen voran! Der Weg um die Stadt ist eng.', source: 'Josua 6,4', parts: [
      { t: 76, kind: 'rock' }, { t: 110, kind: 'bush' }, { t: 146, pit: 26 }, { t: 194, kind: 'thorns' },
    ] },
    { at: 14650, hint: 'Kein Wort darf zu hören sein! Lauf still weiter um die Stadt.', source: 'Josua 6,10', parts: [
      { t: 76, kind: 'boulder' }, { t: 112, kind: 'vine' }, { t: 147, kind: 'rockfall', roll: 4 }, { t: 182, kind: 'rock' }, { t: 217, kind: 'boulder' },
    ] },
    { at: 17600, hint: 'Früh am siebten Tag, als es hell wird, geht es los!', source: 'Josua 6,15', parts: [
      { t: 76, kind: 'rock' }, { t: 112, kind: 'bush' }, { t: 147, kind: 'boulder' }, { t: 183, kind: 'jars' }, { t: 219, kind: 'thorns' },
    ] },
    { at: 20600, hint: 'Siebenmal herum! Schaffst du sieben Sprünge ohne Fehler?', source: 'Josua 6,15', parts: [
      { t: 76, kind: 'rock' }, { t: 114, kind: 'bush' }, { t: 150, kind: 'rock' }, { t: 194, kind: 'boulder' }, { t: 232, kind: 'rock' }, { t: 268, kind: 'bush' }, { t: 312, kind: 'thorns' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'rockfall'],
    ['rock', 'bush', 'jars', 'boulder', 'rockfall'],
    ['rock', 'bush', 'jars', 'boulder', 'thorns', 'rockfall', 'vine'],
  ],
  extra: {
    at: [6300, 7100], title: 'Rahabs Fenster', length: 6600, from: 10600, hero: 'man', crew: ['simon'], night: 0.55, obstacles: ['rock', 'bush', 'boulder'],
    finds: [{ name: 'Rahabs Vertrauen', sprite: 'heart', at: 3300, text: 'Rahab sagt: Euer Gott ist Gott, oben im Himmel und unten auf der Erde!', source: 'Josua 2,11' }],
    story: [
      { at: 0, text: 'Geheimer Weg gefunden! So entkamen die zwei Kundschafter aus Jericho.', source: 'Josua 2,1–2.15' },
      { at: 2000, text: 'Rahab versteckt sie auf dem Dach und lässt sie am Seil durchs Fenster hinab.', source: 'Josua 2,6.15' },
      { at: 4600, text: 'Drei Tage bleiben sie in den Bergen. Niemand findet sie.', source: 'Josua 2,22' },
    ],
    done: { text: 'Sie sagen zu Josua: Gott hat uns das ganze Land gegeben!', source: 'Josua 2,24' },
  },
}
