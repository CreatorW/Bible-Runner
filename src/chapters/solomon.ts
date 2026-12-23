import type { Chapter } from '../chapter.ts'

export const BUILDING = 8000
export const FINISHED = 13500
export const TORN = 17000
export const LAMP = 26000

export const solomon: Chapter = {
  number: 13,
  title: 'Salomo',
  scene: 'Ein Bote läuft nach rechts, durch Jerusalem am Tempel vorbei, danach teilt sich der Weg in oben und unten',
  sections: [{ name: 'Weisheit', end: BUILDING }, { name: 'Tempel', end: TORN }, { name: 'Zwei Reiche', end: LAMP }],
  intro: [
    { text: 'Nach David wird sein Sohn Salomo König. Gott fragt ihn im Traum: Was wünschst du dir?', source: '1. Könige 3,5' },
    { text: 'Salomo will kein Gold. Er wünscht sich ein Herz, das auf Gott hört. Das gefällt Gott!', source: '1. Könige 3,9–12' },
    { text: 'Du bist ein Bote des Königs. Salomo baut für Gott einen Tempel. Hilf mit!', source: '1. Könige 6,1', action: 'Tippe zum Bauen' },
    { text: 'Später teilt sich der Weg: Lauf oben oder unten. Finde diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Aus vielen Ländern kommen Menschen, um Salomos weise Worte zu hören.', source: '1. Könige 5,14' },
    { at: 5700, text: 'Aus dem Libanon kommt Zedernholz für den Tempel.', source: '1. Könige 5,20–24' },
    { at: BUILDING, text: 'Sieben Jahre wird gebaut. Kein Hammer ist auf der Baustelle zu hören.', source: '1. Könige 6,7.38' },
    { at: FINISHED, text: 'Der Tempel ist fertig! Die Bundeslade kommt hinein, und Gottes Wolke füllt das Haus.', source: '1. Könige 8,6–11' },
    { at: 15600, text: 'Doch als Salomo alt ist, betet er auch fremde Götter an.', source: '1. Könige 11,4–10' },
    { at: TORN, text: 'Das Reich zerreißt! Oben geht es durch Juda, unten durch Israel.', source: '1. Könige 12,16–20' },
    { at: 21200, text: 'Im Norden stellen sie goldene Kälber auf. Das Volk vergisst Gott wieder.', source: '1. Könige 12,28–30' },
    { at: 24800, text: 'Die Könige versagen. Aber Gott hält, was er David versprochen hat.', source: '1. Könige 11,36 und 15,4' },
  ],
  finds: [
    { name: 'Sprüche', sprite: 'scroll', at: 1800, text: 'Kluge Sprüche! Salomo hat Tausende davon gedichtet. Viele stehen in der Bibel.', source: '1. Könige 5,12 und Sprüche 1,1' },
    { name: 'Zeder', sprite: 'cedar', at: 5000, text: 'Eine Zeder! König Hiram schickt die Stämme als Flöße über das Meer.', source: '1. Könige 5,22–23' },
    { name: 'Leuchter', sprite: 'lampstand', at: 10500, text: 'Ein goldener Leuchter! Zehn davon stehen im Tempel.', source: '1. Könige 7,49' },
    { name: 'Edelstein', sprite: 'gem', at: 14200, text: 'Ein Edelstein! Die Königin von Saba bringt Geschenke und staunt über Salomos Weisheit.', source: '1. Könige 10,1–10' },
    { name: 'Mantel', sprite: 'tornCloak', at: 19400, alsoY: -52, text: 'Ein Stück Mantel! Der Prophet Ahija zerreißt ihn in zwölf Teile: So zerreißt das Reich.', source: '1. Könige 11,29–32' },
    { name: 'Lampe', sprite: 'lamp', at: 24300, text: 'Eine Lampe! Gott sagt: Davids Licht in Jerusalem soll nicht ausgehen.', source: '1. Könige 11,36' },
  ],
  questions: [
    {
      text: 'Zwei Frauen streiten um ein Baby. Jede sagt: Es ist meins! Wie findet Salomo die echte Mutter?',
      answers: ['Er prüft, wer es wirklich liebt', 'Er fragt, wer lauter ruft'], right: 0,
      yes: { text: 'Richtig! Die echte Mutter gibt ihr Kind lieber her, als dass ihm etwas passiert.', source: '1. Könige 3,16–28' },
      no: 'Noch nicht ganz: Laut sein kann jeder. Woran erkennt man eine echte Mutter?',
    },
    {
      text: 'Salomo ist tot. Das Volk bittet den neuen König Rehabeam: Mach unsere Last leichter! Was wäre klug?',
      answers: ['Noch strenger sein', 'Freundlich sein und helfen'], right: 1, parts: true,
      yes: { text: 'Richtig! Aber Rehabeam hört nicht auf diesen Rat. Zehn Stämme trennen sich von ihm.', source: '1. Könige 12,6–16' },
      no: 'Noch nicht ganz: Das raten ihm seine jungen Freunde. Was werden die Leute dann wohl tun?',
    },
  ],
  rescue: [
    { text: 'Aus welchem Holz wird der Tempel gebaut?', answers: ['Aus Zedern vom Libanon', 'Aus Palmen'], right: 0, source: '1. Könige 5,20' },
    { text: 'Wie lange wird am Tempel gebaut?', answers: ['Sieben Tage', 'Sieben Jahre'], right: 1, source: '1. Könige 6,38' },
    { text: 'Wer besucht Salomo mit vielen Kamelen?', answers: ['Die Königin von Saba', 'Der Pharao'], right: 0, source: '1. Könige 10,1–2' },
  ],
  goal: { text: 'Geschafft! Das Reich ist zerrissen. Aber Gottes Versprechen an David bleibt ganz.', source: '1. Könige 11,36' },
  treasure: [
    { text: 'Salomo war weiser als alle anderen. Trotzdem ist sein Herz von Gott weggelaufen.', source: '1. Könige 5,11 und 11,4' },
    { text: 'Jesus sagt: „Hier ist mehr als Salomo.“ Er war Gott immer treu.', source: 'Matthäus 12,42 und Johannes 8,29' },
    { text: 'Der Tempel zeigte: Gott will bei den Menschen wohnen. Jesus starb am Kreuz und lebt. Durch ihn dürfen alle zu Gott kommen.', source: 'Johannes 2,19–21 und Epheser 2,13–18' },
  ],
  treasureSprite: 'lamp',
  platforms: [
    { at: 17800, w: 260, y: 84 },
    { at: 18120, w: 700, y: 30, over: true }, { at: 18960, w: 700, y: 30, over: true }, { at: 19800, w: 560, y: 30, over: true }, { at: 20500, w: 500, y: 30, over: true },
  ],
  deeds: [{
    at: 8750, kind: 'catch', items: ['block', { skip: 'hammer' }, 'block', 'block', { skip: 'hammer' }, 'block'],
    hint: { text: 'Kein Hammer darf zu hören sein! Tippe nur, wenn ein fertiger Stein im Ring ist.', source: '1. Könige 6,7' },
    miss: { text: 'Vorsicht! Nur die fertigen Steine, keinen Hammer.', source: '1. Könige 6,7' },
    done: { text: 'Ganz leise wächst Gottes Haus in die Höhe.', source: '1. Könige 6,7' },
  }],
  tricks: [    { at: 2900, hint: 'Im Libanon werden Zedern gefällt! Jeder Stamm rollt anders schnell.', source: '1. Könige 5,20', parts: [
      { t: 76, kind: 'log', roll: 3 }, { t: 112, kind: 'log', roll: 6 }, { t: 150, pit: 22 }, { t: 200, kind: 'log', roll: 2 },
    ] },
    { at: 5850, hint: 'Das Holz kommt übers Meer und dann nach Jerusalem!', source: '1. Könige 5,23 und 2. Chronik 2,15', parts: [
      { t: 76, kind: 'log', roll: 5 }, { t: 111, kind: 'jars' }, { t: 146, pit: 18 }, { t: 192, kind: 'log', roll: 2 }, { t: 227, kind: 'boulder' },
    ] },
    { at: 11700, hint: 'Der Tempel wird gebaut! Über das Holz springen, unter den Tüchern nur laufen.', source: '1. Könige 6,14–15', parts: [
      { t: 76, kind: 'planks' }, { t: 114, kind: 'banner' }, { t: 152, kind: 'boulder' }, { t: 190, kind: 'banner' }, { t: 226, kind: 'planks' },
    ] },
    { at: 14650, hint: 'Die Königin von Saba kommt! Ihre Kamele tragen Gewürze, Gold und Edelsteine.', source: '1. Könige 10,1–2', parts: [
      { t: 76, kind: 'camel', roll: 1 }, { t: 112, kind: 'camel', roll: 2 }, { t: 148, kind: 'jars' }, { t: 184, kind: 'camel', roll: 4 },
    ] },
    { at: 21400, hint: 'Zehn Stämme reißen sich los! Die Risse kommen immer schneller.', source: '1. Könige 11,31', parts: [
      { t: 76, pit: 22 }, { t: 124, pit: 19 }, { t: 168, pit: 16 }, { t: 207, pit: 13 },
    ] },
  ],
  obstacles: [
    ['jars', 'rock', 'bush', 'cart', 'log'],
    ['planks', 'jars', 'boulder', 'cart', 'log', 'banner'],
    ['rock', 'boulder', 'thorns', 'thistle', 'scorpion'],
  ],
  extra: {
    at: [9600], title: 'Helfer am Bau', length: 9000, from: -4000, waiting: 'builder', item: 'gem', obstacles: ['planks', 'boulder', 'log'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Die Bauleute brauchen kostbare Steine für den Tempel. Bring sie ihnen!', source: '1. Könige 5,31–32' },
      { at: 4500, text: 'Alle Steine werden schon im Steinbruch fertig behauen.', source: '1. Könige 6,7' },
    ],
    done: { text: 'Geschafft! Große, kostbare Steine tragen nun Gottes Haus.', source: '1. Könige 5,31' },
  },
}
