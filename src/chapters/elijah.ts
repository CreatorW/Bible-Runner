import type { Chapter } from '../chapter.ts'

export const WIDOW = 6300
export const CARMEL = 8000
export const ALTAR = 17000
export const RACE = 17900
export const JEZREEL = 19600
export const HOREB = 25100
export const SENT = 26000

export const elijah: Chapter = {
  number: 14,
  title: 'Elia',
  scene: 'Elia läuft nach rechts, vom Bach durch das trockene Land zum Karmel, dann durch Regen und Wüste bis zum Berg Horeb',
  sections: [{ name: 'Dürre', end: CARMEL }, { name: 'Karmel', end: ALTAR }, { name: 'Stille', end: SENT }],
  intro: [
    { text: 'König Ahab und Königin Isebel beten den Götzen Baal an. Fast alle in Israel machen mit.', source: '1. Könige 16,30–33 und 19,18' },
    { text: 'Der Prophet Elia sagt zu Ahab: Gott lebt! Es wird nicht regnen, bis ich es sage.', source: '1. Könige 17,1' },
    { text: 'Elia versteckt sich am Bach Krit. Dort schickt Gott ihm Raben mit Brot und Fleisch.', source: '1. Könige 17,2–6', action: 'Tippe, und ein Rabe kommt' },
    { text: 'An einer Stelle hilft kein Springen, nur Stillsein. Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Es regnet nicht mehr. Der Bach wird immer kleiner.', source: '1. Könige 17,7' },
    { at: 5700, text: 'Gott schickt Elia zu einer armen Witwe nach Sarepta.', source: '1. Könige 17,8–10' },
    { at: CARMEL, text: 'Elia ruft das Volk auf den Berg Karmel: Wie lange schwankt ihr hin und her? Wer ist Gott?', source: '1. Könige 18,19–21' },
    { at: 9900, text: 'Die Propheten von Baal rufen und tanzen den ganzen Tag. Aber es kommt keine Antwort.', source: '1. Könige 18,26–29' },
    { at: 13500, text: 'Elia baut den Altar für Gott wieder auf. Rundherum gräbt er einen Graben.', source: '1. Könige 18,30–32' },
    { at: ALTAR, text: 'Elia betet um Regen. Siebenmal schaut sein Diener zum Meer.', source: '1. Könige 18,42–43' },
    { at: RACE, text: 'Der Regen kommt! Gott gibt Elia Kraft: Lauf vor König Ahabs Wagen her bis Jesreel!', source: '1. Könige 18,44–46' },
    { at: 20000, text: 'Isebel ist wütend. Elia flieht in die Wüste. Er ist müde und kann nicht mehr.', source: '1. Könige 19,1–4' },
    { at: 23200, text: 'Elia schläft unter einem Ginsterstrauch ein. Da berührt ihn ein Engel.', source: '1. Könige 19,5' },
  ],
  finds: [
    { name: 'Rabe', sprite: 'raven', at: 1800, text: 'Ein Rabe! Jeden Morgen und jeden Abend bringt er Elia etwas zu essen.', source: '1. Könige 17,6' },
    { name: 'Mehltopf', sprite: 'flourPot', at: 5000, text: 'Ein Mehltopf! Bei der Witwe wird er nicht leer, bis es wieder regnet.', source: '1. Könige 17,14–16' },
    { name: 'Altar', sprite: 'altar', at: 10500, text: 'Ein Altar! Elia nimmt zwölf Steine, für jeden Stamm Israels einen.', source: '1. Könige 18,31' },
    { name: 'Krug', sprite: 'waterJar', at: 14700, text: 'Ein Wasserkrug! Elia lässt alles nass machen: Holz, Altar und Graben.', source: '1. Könige 18,34–35' },
    { name: 'Wolke', sprite: 'smallCloud', at: 19100, text: 'Eine Wolke, so klein wie eine Hand! Daraus wird der große Regen.', source: '1. Könige 18,44–45' },
    { name: 'Brot', sprite: 'bread', at: 24050, y: 8, text: 'Warmes Brot und Wasser! Der Engel sagt: Steh auf und iss, du hast einen weiten Weg.', source: '1. Könige 19,6–8' },
  ],
  questions: [
    {
      text: 'Die Witwe hat nur noch eine Handvoll Mehl. Elia bittet sie um Brot und sagt: Gott sorgt für euch. Was macht sie?',
      answers: ['Sie vertraut Gott und teilt', 'Sie versteckt das Mehl'], right: 0,
      yes: { text: 'Richtig! Und das Mehl und das Öl gehen nicht aus. Alle werden satt.', source: '1. Könige 17,12–16' },
      no: 'Noch nicht ganz: Sie hat zwar Angst. Aber was hat Gott ihr versprochen?',
    },
    {
      text: 'Zwölf Krüge Wasser hat Elia über Holz und Altar gießen lassen! Warum?',
      answers: ['Damit nichts anbrennt', 'Damit alle sehen: Nur Gott kann das anzünden'], right: 1, parts: true,
      yes: { text: 'Richtig! Elia betet, und Gottes Feuer fällt herab. Alle rufen: Der HERR ist Gott!', source: '1. Könige 18,36–39' },
      no: 'Noch nicht ganz: Elia wartet ja auf Feuer. Kann ein Mensch nasses Holz so einfach anzünden?',
    },
  ],
  goal: { text: 'Geschafft! Elia konnte nicht mehr. Aber Gott hat ihn nicht losgelassen.', source: '1. Könige 19,4–18' },
  treasure: [
    { text: 'Elia dachte: Ich bin ganz allein. Aber Gott hat ihn gestärkt und ganz leise mit ihm geredet.', source: '1. Könige 19,10–13' },
    { text: 'Viele Jahre später steht Elia auf einem Berg neben Jesus. Gott sagt: Das ist mein lieber Sohn. Hört auf ihn!', source: 'Matthäus 17,1–5' },
    { text: 'Jesus starb am Kreuz und lebt. Er verspricht: Ich bin jeden Tag bei euch. Du bist nie allein!', source: 'Matthäus 28,5–6.20' },
  ],
  treasureSprite: 'light',
  chase: { from: [RACE], until: JEZREEL, caught: 'Ahabs Wagen hat dich überholt! Gleich noch einmal.' },
  still: {
    at: HOREB,
    stages: [
      { text: 'Vierzig Tage läuft Elia bis zum Berg Horeb. Jetzt ganz still sein: Nicht tippen!', source: '1. Könige 19,8–11' },
      { text: 'Ein Sturm zerbricht Felsen! Aber Gott ist nicht im Sturm. Bleib still.', source: '1. Könige 19,11' },
      { text: 'Ein Erdbeben! Aber Gott ist nicht im Erdbeben. Bleib still.', source: '1. Könige 19,11' },
      { text: 'Ein Feuer! Aber Gott ist nicht im Feuer. Bleib still.', source: '1. Könige 19,12' },
      { text: 'Und dann: ein ganz leises, sanftes Sausen … Gott ist da.', source: '1. Könige 19,12–13' },
    ],
    hush: { text: 'Pst! Nicht tippen. Nur stehen und horchen.', source: '' },
    done: { text: 'Gott sagt: Geh wieder los! Du bist nicht allein. Siebentausend in Israel halten zu mir.', source: '1. Könige 19,15–18' },
  },
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  tricks: [
    { at: 2900, hint: 'Raben! Über die tiefen springen, unter den hohen durchlaufen.', parts: [
      { t: 76, kind: 'raven', hop: 0 }, { t: 114, kind: 'raven', hop: 1 }, { t: 152, kind: 'raven', hop: 0 }, { t: 188, kind: 'boulder' }, { t: 226, kind: 'raven', hop: 1 },
    ] },
    { at: 5850, hint: 'Kein Tropfen Regen! Der Bach ist leer und voller Risse.', parts: [
      { t: 76, pit: 16 }, { t: 117, kind: 'raven', hop: 1 }, { t: 152, pit: 22 }, { t: 202, kind: 'thistle' }, { t: 237, kind: 'raven', hop: 0 },
    ] },
    { at: 8550, hint: 'Hinauf auf den Karmel! Die Felsen tragen dich nach oben.', parts: [
      { t: 80, pit: 100 }, { t: 92, step: 28, y: 118, lift: 40 }, { t: 140, step: 24, y: 62 },
    ] },
    { at: 11700, hint: 'Krüge und Gräben, immer im Wechsel!', parts: [
      { t: 76, kind: 'jars' }, { t: 111, pit: 14 }, { t: 154, kind: 'jars' }, { t: 189, pit: 22 }, { t: 240, kind: 'jar' },
    ] },
    { at: 14980, hint: 'Zwölf Krüge Wasser! Finde den Takt.', parts: [
      { t: 76, kind: 'jars' }, { t: 110, kind: 'jar' }, { t: 143, kind: 'boulder' }, { t: 178, kind: 'jar' },
    ] },
    { at: 20900, hint: 'Wüstensturm! Manche Büsche rollen, andere stehen fest.', parts: [
      { t: 76, kind: 'thorns' }, { t: 113, kind: 'tumbleweed', roll: 5 }, { t: 147, kind: 'scorpion' }, { t: 182, kind: 'tumbleweed', roll: 2 }, { t: 215, kind: 'thorns' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'raven', 'thistle', 'scorpion'],
    ['jars', 'boulder', 'stump', 'rock', 'rockfall'],
    ['rock', 'boulder', 'thorns', 'thistle', 'tumbleweed'],
  ],
  extra: {
    at: [SENT], title: 'Elisa kommt mit', length: 9000, from: 27500, hero: 'elijah', partner: 'man', obstacles: ['rock', 'bush', 'stump'],
    story: [
      { at: 0, text: 'Elisa pflügt auf dem Feld. Da wirft Elia ihm seinen Mantel um.', source: '1. Könige 19,19' },
      { at: 1500, text: 'Elisa läuft mit! Er springt kurz nach dir. Spring darum etwas früher.', source: '1. Könige 19,20' },
      { at: 5500, text: 'Elisa lässt alles zurück und hilft Elia.', source: '1. Könige 19,21' },
    ],
    done: { text: 'Elia ist nicht mehr allein. Siebentausend andere halten auch noch zu Gott.', source: '1. Könige 19,18.21' },
  },
}
