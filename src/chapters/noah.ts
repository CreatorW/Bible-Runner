import type { Chapter } from '../chapter.ts'

export const RAIN = 8000
export const ARK = 17000
export const LAND_END = 26000

export const noah: Chapter = {
  number: 3,
  title: 'Noah',
  scene: 'Noah und seine Frau laufen nach rechts, erst zur Arche und dann ins neue Land',
  sections: [{ name: 'Bau', end: RAIN }, { name: 'Regen', end: ARK }, { name: 'Neues Land', end: LAND_END }],
  intro: [
    { text: 'Die Menschen waren böse geworden und taten einander weh. Das machte Gott sehr traurig.', source: '1. Mose 6,5–6 und 6,11' },
    { text: 'Aber Noah hörte auf Gott. Gott sagte ihm: Eine große Flut kommt. Baue ein riesiges Schiff, die Arche!', source: '1. Mose 6,9–17' },
    { text: 'Noah baut genau so, wie Gott es sagt. Hilf ihm und schlage die Bretter fest!', source: '1. Mose 6,22', action: 'Tippe zum Hämmern' },
    { text: 'Jetzt fehlen noch Vorräte und Tiere. Lauf los und finde diese sechs Dinge!', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Ein Schiff, mitten auf dem Land! Pass auf der Baustelle gut auf.', source: '1. Mose 6,14–16' },
    { at: RAIN, text: 'Die Tiere kommen zu Noah, immer zwei und zwei. Zeig ihnen den Weg!', source: '1. Mose 7,8–9' },
    { at: 9500, text: 'Es regnet, und das Wasser steigt. Wer stolpert, verliert Vorsprung!', source: '1. Mose 7,11–12' },
    { at: 15600, text: 'Da vorne ist die Arche. Schnell hinein!', source: '1. Mose 7,7' },
    { at: ARK, text: 'Das Wasser sinkt. Noah will wissen, ob die Erde schon trocken ist.', source: '1. Mose 8,3–8' },
    { at: 18400, text: 'Das Wasser ist weg. Alle dürfen wieder hinaus!', source: '1. Mose 8,14–19' },
    { at: 21900, text: 'Gott verspricht: Saat und Ernte, Sommer und Winter sollen nicht mehr aufhören.', source: '1. Mose 8,22' },
    { at: 24300, text: 'Schau nach oben! Gott setzt seinen Bogen in die Wolken.', source: '1. Mose 9,13' },
  ],
  finds: [
    { name: 'Holz', sprite: 'wood', at: 1800, text: 'Gutes Holz! Daraus baut Noah die Arche, mit vielen Kammern.', source: '1. Mose 6,14' },
    { name: 'Pech', sprite: 'pitch', at: 5000, text: 'Ein Topf Pech! Damit wird die Arche innen und außen dicht.', source: '1. Mose 6,14' },
    { name: 'Löwen', sprite: 'lion', at: 10500, text: 'Zwei Löwen! Von allen Tieren kommt ein Paar in die Arche.', source: '1. Mose 6,19–20' },
    { name: 'Schafe', sprite: 'lamb', at: 14200, text: 'Die Schafe! Von manchen Tieren sollte Noah sogar mehr mitnehmen.', source: '1. Mose 7,2–3' },
    { name: 'Taube', sprite: 'dove', at: 19400, text: 'Die Taube! Sie bringt ein frisches Ölblatt. Da weiß Noah: Das Wasser geht zurück.', source: '1. Mose 8,11' },
    { name: 'Altar', sprite: 'altar', at: 23300, text: 'Ein Altar aus Steinen! Nach der Flut dankt Noah Gott.', source: '1. Mose 8,20' },
  ],
  questions: [
    {
      text: 'Alles ist bereit. Noch scheint die Sonne, aber Gott sagt: Geh in die Arche! Was ist richtig?',
      answers: ['Erst auf Regen warten', 'Gott vertrauen und losgehen'], right: 1,
      yes: { text: 'Richtig! Noah vertraut Gott, auch wenn er die Flut noch nicht sehen kann.', source: 'Hebräer 11,7' },
      no: 'Noch nicht ganz: Wenn das Wasser da ist, ist es zu spät. Wem kann Noah vertrauen?',
    },
    {
      text: 'Alle gehen in die Arche. Wer macht hinter ihnen die Tür zu?',
      answers: ['Gott selbst', 'Noah ganz allein'], right: 0, parts: true,
      yes: { text: 'Richtig! Gott selbst schließt zu. Das Wasser hebt die Arche hoch, und alle darin sind sicher.', source: '1. Mose 7,16–18' },
      no: 'Noch nicht ganz: Noah muss sich nicht selbst retten. Wer passt auf alle in der Arche auf?',
    },
  ],
  rescue: [
    { text: 'Womit wird die Arche dicht gemacht?', answers: ['Mit Pech', 'Mit Wolle'], right: 0, source: '1. Mose 6,14' },
    { text: 'Was bringt die Taube zu Noah zurück?', answers: ['Eine Feder', 'Ein Ölblatt'], right: 1, source: '1. Mose 8,11' },
    { text: 'Was setzt Gott als Zeichen in die Wolken?', answers: ['Seinen Bogen', 'Einen Stern'], right: 0, source: '1. Mose 9,13' },
  ],
  goal: { text: 'Geschafft! Nie wieder soll eine Flut die ganze Erde zerstören. Daran erinnert der Regenbogen.', source: '1. Mose 9,11–15' },
  treasure: [
    { text: 'Gott schließt einen Bund mit Noah und mit allen Tieren. Ein Bund ist ein Versprechen, das bleibt.', source: '1. Mose 9,9–11' },
    { text: 'In die Arche führte eine Tür, und dahinter war man sicher. Jesus sagt: „Ich bin die Tür.“', source: '1. Mose 6,16 und Johannes 10,9' },
    { text: 'Jesus starb am Kreuz, damit wir zu Gott kommen können. Wer ihm vertraut, ist sicher wie Noah in der Arche.', source: '1. Petrus 3,18–21' },
  ],
  treasureSprite: 'rainbow',
  deeds: [{
    at: 17400, kind: 'catch', items: [{ skip: 'raven' }, 'whiteDove', { skip: 'raven' }, { skip: 'raven' }, 'whiteDove'],
    hint: { text: 'Streck die Hand aus, wenn die Taube kommt! Der Rabe fliegt weiter hin und her.', source: '1. Mose 8,7–9' },
    miss: { text: 'Nur die Taube! Sie braucht einen Platz zum Ausruhen.', source: '1. Mose 8,9' },
    done: { text: 'Die Taube ist wieder da, mit einem frischen Ölblatt im Schnabel!', source: '1. Mose 8,11' },
  }],
  tricks: [    { at: 2900, hint: 'Gott sagt: Bau eine Arche aus Holz! Die Stämme rollen heran.', source: '1. Mose 6,14', parts: [
      { t: 76, kind: 'log', roll: 3 }, { t: 118, kind: 'log', roll: 3 }, { t: 162, kind: 'planks' }, { t: 200, kind: 'log', roll: 5 },
    ] },
    { at: 5850, hint: 'Pech für innen und außen! Die Eimer hängen am Seil.', source: '1. Mose 6,14', parts: [
      { t: 76, kind: 'bucket', hop: 0 }, { t: 112, kind: 'log', roll: 3 }, { t: 148, kind: 'bucket', hop: 1 }, { t: 184, kind: 'planks' }, { t: 220, kind: 'log', roll: 5 },
    ] },
    { at: 11700, hint: 'Die Quellen der Tiefe brechen auf! Spring über das Wasser.', source: '1. Mose 7,11', parts: [
      { t: 76, pit: 20 }, { t: 124, kind: 'fountain' }, { t: 160, pit: 24 }, { t: 212, kind: 'fountain' },
    ] },
    { at: 14650, hint: 'Immer zwei und zwei! Kamele und Elefanten kommen dir entgegen.', source: '1. Mose 7,8–9', parts: [
      { t: 76, kind: 'camel', roll: 1 }, { t: 111, kind: 'camel', roll: 1 }, { t: 148, kind: 'elephant', roll: 3 }, { t: 184, kind: 'elephant', roll: 3 },
    ] },
    { at: 20600, hint: 'Das Wasser geht zurück! Nur noch Pfützen: Tippe kurz, und erst am Ende lang.', source: '1. Mose 8,13', parts: [
      { t: 76, pit: 11 }, { t: 74, kind: 'vine', hang: 30 }, { t: 120, pit: 11 }, { t: 118, kind: 'vine', hang: 30 }, { t: 164, pit: 25 },
    ] },
    { at: 23750, hint: 'Endlich hinaus aus der Arche! Unter den Zweigen nur kurz tippen.', source: '1. Mose 8,18–19', parts: [
      { t: 76, kind: 'stump' }, { t: 74, kind: 'vine', hang: 30 }, { t: 118, pit: 24 }, { t: 170, kind: 'rock' }, { t: 168, kind: 'vine', hang: 30 },
    ] },
  ],
  obstacles: [
    ['planks', 'bucket', 'stump', 'rock', 'log'],
    ['stump', 'rock', 'bush', 'boulder', 'log'],
    ['stump', 'rock', 'boulder', 'bird', 'log', 'vine'],
  ],
  chase: { from: [9500], until: 16200, caught: 'Das Wasser hat euch eingeholt. Gleich noch einmal!' },
  extra: {
    at: [8700], title: 'Immer zwei und zwei', length: 9000, from: -9500, hero: 'noah', partner: 'lionRun', obstacles: ['planks', 'rock', 'stump'],
    story: [
      { at: 0, text: 'Der Löwe läuft mit! Er springt kurz nach dir. Spring darum etwas früher.', source: '1. Mose 7,8–9' },
      { at: 4500, text: 'Die Tiere kommen zu Noah, Männchen und Weibchen.', source: '1. Mose 7,15–16' },
    ],
    done: { text: 'Immer zwei und zwei gehen sie in die Arche, so wie Gott es gesagt hat.', source: '1. Mose 7,9' },
  },
}
