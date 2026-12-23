import type { Chapter } from '../chapter.ts'
import { paul } from './paul.ts'

export const SHIP = 2450
export const SWALLOWED = 8000
export const TURN = 13900
export const BEACH = 17000
export const NINEVEH = 18400
export const SHADE = 26000

export const jonah: Chapter = {
  number: 15,
  title: 'Jona',
  scene: 'Jona läuft zuerst falsch herum nach links, über ein Schiff und durch den Bauch des Fisches. Dort dreht sich alles um, und er läuft nach rechts bis Ninive',
  sections: [{ name: 'Flucht', end: SWALLOWED }, { name: 'Im Fisch', end: BEACH }, { name: 'Ninive', end: SHADE }],
  intro: [
    { text: 'Gott sagt zu Jona: Geh nach Ninive! Die Menschen dort tun viel Böses. Warne sie!', source: 'Jona 1,1–2' },
    { text: 'Aber Ninive ist die Stadt der Feinde. Jona will nicht, dass Gott ihnen vergibt.', source: 'Jona 3,10–4,2' },
    { text: 'Im Hafen von Jafo liegt ein Schiff. Es fährt nach Tarsis, ganz weit weg.', source: 'Jona 1,3', action: 'Tippe, um das Segel zu hissen' },
    { text: 'Achtung, Jona läuft falsch herum! Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Jona läuft los, aber in die falsche Richtung. Er will ganz weit weg von Gott!', source: 'Jona 1,3' },
    { at: SHIP, text: 'Kaum ist das Schiff auf dem Meer, schickt Gott einen gewaltigen Sturm.', source: 'Jona 1,4' },
    { at: 5700, text: 'Alle haben Angst. Nur Jona schläft unten im Schiff! Der Kapitän weckt ihn: Bete zu deinem Gott!', source: 'Jona 1,5–6' },
    { at: SWALLOWED, text: 'Gott schickt einen großen Fisch, der Jona verschluckt. Drei Tage und drei Nächte ist er darin.', source: 'Jona 2,1' },
    { at: TURN - 100, text: 'Da betet Jona. Er will nicht mehr weglaufen. Jetzt dreht sich alles um!', source: 'Jona 2,2–10' },
    { at: 15600, text: 'Gott hört Jona sogar ganz tief unten im Meer.', source: 'Jona 2,3–8' },
    { at: BEACH, text: 'Gott sagt noch einmal: Geh nach Ninive! Und diesmal geht Jona.', source: 'Jona 3,1–3' },
    { at: 18900, text: 'Jona ruft in der Stadt: Noch vierzig Tage, dann geht Ninive unter!', source: 'Jona 3,4' },
    { at: 20200, text: 'Alle hören auf Gott, sogar der König. Sie wollen nichts Böses mehr tun.', source: 'Jona 3,5–9' },
    { at: 22400, text: 'Gott verschont die Stadt. Aber Jona ärgert sich, weil Gott so freundlich ist.', source: 'Jona 3,10–4,3' },
    { at: 24800, text: 'Ein Wurm frisst die Pflanze, und Jona ist traurig. Gott sagt: Und mir sollte Ninive nicht leidtun?', source: 'Jona 4,7–11' },
  ],
  finds: [
    { name: 'Silber', sprite: 'silver', at: 1700, text: 'Silber! Jona bezahlt die Fahrt und steigt ins Schiff.', source: 'Jona 1,3' },
    { name: 'Lose', sprite: 'lots', at: 5000, text: 'Lose! Die Seeleute wollen wissen, wer schuld am Sturm ist. Es trifft Jona.', source: 'Jona 1,7' },
    { name: 'Tang', sprite: 'seaweed', at: 10500, text: 'Seetang! Jona erzählt: Er hatte sich im Meer um meinen Kopf gewickelt.', source: 'Jona 2,6' },
    { name: 'Gebet', sprite: 'heart', at: 14900, text: 'Ein Gebet! Jona sagt mitten im Fisch Danke: Bei Gott ist Hilfe.', source: 'Jona 2,10' },
    { name: 'Sacktuch', sprite: 'sackcloth', at: 19500, text: 'Kratziges Sacktuch! Der König zieht es an. Das heißt: Es tut mir leid.', source: 'Jona 3,6' },
    { name: 'Pflanze', sprite: 'castor', at: 24050, y: 8, text: 'Eine Pflanze mit großen Blättern! Gott schenkt Jona Schatten.', source: 'Jona 4,5–6' },
  ],
  questions: [
    {
      text: 'Jona sagt: Ich bin schuld am Sturm. Werft mich ins Meer! Was tun die Seeleute zuerst?',
      answers: ['Sie rudern, um ihn zu retten', 'Sie werfen ihn sofort hinein'], right: 0, parts: true,
      yes: { text: 'Richtig! Aber es klappt nicht. Sie beten und werfen Jona ins Meer. Sofort wird es still.', source: 'Jona 1,12–15' },
      no: 'Noch nicht ganz: Die Seeleute wollen nicht, dass Jona etwas passiert. Was können sie noch versuchen?',
    },
    {
      text: 'Wozu hat Gott den großen Fisch geschickt?',
      answers: ['Um Jona Angst zu machen', 'Um Jona zu retten'], right: 1, parts: true,
      yes: { text: 'Richtig! Ohne den Fisch wäre Jona ertrunken. Auf Gottes Wort spuckt er ihn an Land.', source: 'Jona 2,7.11' },
      no: 'Noch nicht ganz: Jona lag mitten im tiefen Meer. Was wäre ohne den Fisch passiert?',
    },
  ],
  rescue: [
    { text: 'In welche Stadt soll Jona gehen?', answers: ['Nach Ninive', 'Nach Jericho'], right: 0, source: 'Jona 1,2' },
    { text: 'Wie lange ist Jona im Fisch?', answers: ['Vierzig Tage', 'Drei Tage und drei Nächte'], right: 1, source: 'Jona 2,1' },
    { text: 'Was tut Jona, während der Sturm tobt?', answers: ['Er schläft unten im Schiff', 'Er rudert'], right: 0, source: 'Jona 1,5' },
  ],
  goal: { text: 'Geschafft! Gott hat Geduld und ein großes Herz: für Jona und für Ninive.', source: 'Jona 4,2.10–11' },
  treasure: [
    { text: 'Jesus sagt: Jona war drei Tage im Fisch. Das ist ein Zeichen für das, was mit mir geschieht.', source: 'Matthäus 12,39–40' },
    { text: 'Jona wollte nicht zu seinen Feinden. Jesus kam freiwillig, sogar für Menschen, die gegen Gott waren.', source: 'Römer 5,8–10' },
    { text: 'Jesus starb am Kreuz und wurde ins Grab gelegt. Am dritten Tag ist er auferstanden. Er lebt!', source: '1. Korinther 15,3–4' },
  ],
  treasureSprite: 'bigFish',
  leftUntil: TURN,
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 20100, kind: 'catch', items: ['manB', 'womanB', 'masonB', 'rahelB', 'boasB'],
    hint: { text: 'Ruf es allen zu! Tippe, wenn jemand im Ring ist.', source: 'Jona 3,4' },
    miss: { text: 'Den hat noch keiner gewarnt! Er kommt noch einmal.', source: 'Jona 3,4' },
    done: { text: 'Und die Menschen in Ninive glauben Gott!', source: 'Jona 3,5' },
  }],
  tricks: [    { at: 2900, hint: 'Der Sturm ist so stark, dass das Schiff fast zerbricht!', source: 'Jona 1,4', parts: [
      { t: 76, pit: 14 }, { t: 116, kind: 'barrel', roll: 4 }, { t: 150, pit: 18 }, { t: 198, kind: 'barrel', roll: 1 }, { t: 232, kind: 'barrel', roll: 6 },
    ] },
    { at: 5850, hint: 'Die Seeleute werfen die Ladung ins Meer! Pass auf die Fässer auf.', source: 'Jona 1,5', parts: [
      { t: 76, kind: 'barrel', roll: 5 }, { t: 111, kind: 'jars' }, { t: 146, kind: 'planks' }, { t: 181, kind: 'sack' }, { t: 217, kind: 'barrel', roll: 2 },
    ] },
    { at: 8450, hint: 'Wasser überall! Jona sinkt bis auf den Grund des Meeres.', source: 'Jona 2,4–7', parts: [
      { t: 76, kind: 'tallCoral' }, { t: 111, kind: 'fish', hop: 1 }, { t: 147, kind: 'coral' }, { t: 182, kind: 'fish', hop: 0 },
    ] },
    { at: 11700, hint: 'Drei Tage und drei Nächte im Bauch des Fisches!', source: 'Jona 2,1', parts: [
      { t: 76, kind: 'fish', hop: 1 }, { t: 110, pit: 20 }, { t: 158, kind: 'tallCoral' }, { t: 194, kind: 'fish', hop: 0 },
    ] },
    { at: 17550, hint: 'Der Fisch hat Jona an Land gespuckt! Jetzt aber los.', source: 'Jona 2,11', parts: [
      { t: 76, kind: 'rock' }, { t: 112, kind: 'boulder' }, { t: 147, kind: 'rock' },
    ] },
    { at: 20600, hint: 'Ninive ist riesig, drei Tagereisen groß! Manche Karren sind schnell.', source: 'Jona 3,3', parts: [
      { t: 76, kind: 'cart', roll: 5 }, { t: 110, kind: 'boulder' }, { t: 144, kind: 'cart', roll: 1 }, { t: 177, kind: 'jar' }, { t: 212, kind: 'boulder' },
    ] },
  ],
  obstacles: [
    ['jars', 'sack', 'bucket', 'planks', 'barrel'],
    ['coral', 'tallCoral', 'fish'],
    ['rock', 'boulder', 'jars', 'cart'],
  ],
  extra: {
    at: [24650], title: 'Der heiße Wind', length: 9000, land: paul, from: -9500, hero: 'jonah', wind: '#f0a04a', obstacles: ['tumbleweed', 'bird', 'scorpion'],
    story: [
      { at: 0, text: 'Gott schickt einen heißen Ostwind. In den Böen kommt alles schneller heran!', source: 'Jona 4,8' },
      { at: 4500, text: 'Die Sonne brennt. Jona ist ganz matt.', source: 'Jona 4,8' },
    ],
    done: { text: 'Gott fragt Jona: Ist es recht, dass du so zornig bist?', source: 'Jona 4,9' },
  },
}
