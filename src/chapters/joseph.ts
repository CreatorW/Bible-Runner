import type { Chapter } from '../chapter.ts'
import { jerusalem } from './jerusalem.ts'

export const EGYPT = 4300
export const PALACE = 8000
export const FAMINE = 17000
export const REUNION = 21900
export const RESCUED = 26000

export const joseph: Chapter = {
  number: 7,
  title: 'Josef',
  scene: 'Josef läuft nach rechts, von der Grube durch Ägypten, erst an vollen und dann an trockenen Feldern vorbei',
  sections: [{ name: 'Verkauft', end: PALACE }, { name: 'Gute Jahre', end: FAMINE }, { name: 'Magere Jahre', end: RESCUED }],
  intro: [
    { text: 'Jakob hat zwölf Söhne. Josef hat er besonders lieb und schenkt ihm ein buntes Kleid.', source: '1. Mose 37,3' },
    { text: 'Josef träumt: Die Garben seiner Brüder verneigen sich vor seiner Garbe.', source: '1. Mose 37,7', action: 'Tippe für die Garben' },
    { text: 'Die Brüder sind neidisch. Sie werfen Josef in eine Grube und verkaufen ihn nach Ägypten.', source: '1. Mose 37,11–28' },
    { text: 'Sammle in den guten Jahren viel Korn, dann reicht es für alle! Finde auch diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Josef muss mit einer Karawane mit, weit weg von zu Hause.', source: '1. Mose 37,25–28' },
    { at: EGYPT, text: 'In Ägypten arbeitet Josef für Potifar. Gott ist bei ihm, und alles gelingt.', source: '1. Mose 39,1–4' },
    { at: PALACE, text: 'Der Pharao träumt von sieben fetten und sieben mageren Kühen. Josef erklärt ihm den Traum.', source: '1. Mose 41,1–32' },
    { at: 9900, text: 'Sieben gute Jahre! Sammle so viel Korn, wie du kannst.', source: '1. Mose 41,47–49' },
    { at: FAMINE, text: 'Sieben magere Jahre. Josef teilt aus, was du gesammelt hast.', source: '1. Mose 41,53–57' },
    { at: REUNION, text: 'Josef weint und sagt: „Ich bin Josef, euer Bruder!“ Er vergibt ihnen.', source: '1. Mose 45,1–15' },
    { at: 24800, text: 'Die ganze Familie zieht nach Ägypten und ist gerettet.', source: '1. Mose 46,5–7 und 47,11–12' },
  ],
  finds: [
    { name: 'Kleid', sprite: 'coat', at: 1800, text: 'Das bunte Kleid! Die Brüder haben es Josef weggenommen.', source: '1. Mose 37,23' },
    { name: 'Silber', sprite: 'silver', at: 5000, text: 'Zwanzig Silberstücke! Für so viel haben ihn seine Brüder verkauft.', source: '1. Mose 37,28' },
    { name: 'Kuh', sprite: 'cow', at: 10500, text: 'Eine fette Kuh! Im Traum steht sie für ein gutes Jahr.', source: '1. Mose 41,26' },
    { name: 'Ring', sprite: 'ring', at: 14200, text: 'Der Ring des Pharaos! Josef darf jetzt über ganz Ägypten bestimmen.', source: '1. Mose 41,41–42' },
    { name: 'Becher', sprite: 'cup', at: 19400, text: 'Josefs Silberbecher! Damit prüft er, ob seine Brüder sich geändert haben.', source: '1. Mose 44,1–5' },
    { name: 'Sack', sprite: 'grainSack', at: 24050, y: 8, text: 'Ein Sack voll Korn! So überlebt die ganze Familie.', source: '1. Mose 45,5–7' },
  ],
  questions: [
    {
      text: 'Jemand will Josef zu etwas Bösem überreden. Es würde keiner merken! Was macht Josef?',
      answers: ['Er macht heimlich mit', 'Er sagt Nein'], right: 1, parts: true,
      yes: { text: 'Richtig! Dafür lügt man über ihn, und er kommt ins Gefängnis. Aber Gott ist auch dort bei ihm.', source: '1. Mose 39,7–21' },
      no: 'Noch nicht ganz: Auch wenn kein Mensch es sieht, will Josef etwas nicht verlieren. Was ist ihm wichtig?',
    },
    {
      text: 'Überall ist Hunger. Da bitten die Brüder um Korn, die Josef verkauft haben! Was macht er?',
      answers: ['Er gibt ihnen Korn', 'Er lässt sie hungern'], right: 0,
      yes: { text: 'Richtig! Josef füllt ihre Säcke. Er zahlt ihnen das Böse nicht heim.', source: '1. Mose 42,25' },
      no: 'Noch nicht ganz: Josef könnte sich rächen. Aber würde dann irgendetwas wieder gut?',
    },
  ],
  rescue: [
    { text: 'Für wie viel wird Josef verkauft?', answers: ['Für zwanzig Silberstücke', 'Für einen Sack Korn'], right: 0, source: '1. Mose 37,28' },
    { text: 'Wie viele fette Kühe sieht der Pharao im Traum?', answers: ['Zwei', 'Sieben'], right: 1, source: '1. Mose 41,2' },
    { text: 'Was tut Josef, als er seine Brüder wiedersieht?', answers: ['Er vergibt ihnen', 'Er sperrt sie für immer ein'], right: 0, source: '1. Mose 45,4–15' },
  ],
  goal: { text: 'Geschafft! Josef wurde verkauft und eingesperrt. Aber durch ihn hat Gott viele Menschen gerettet.', source: '1. Mose 50,20' },
  treasure: [
    { text: 'Josef sagt zu seinen Brüdern: Ihr wolltet mir Böses tun, aber Gott hat Gutes daraus gemacht.', source: '1. Mose 50,20' },
    { text: 'Auch Jesus wurde für Silberstücke verraten, obwohl er nichts Böses getan hatte.', source: 'Matthäus 26,14–16 und Lukas 23,41' },
    { text: 'Menschen brachten Jesus ans Kreuz. Aber Gott machte daraus das Beste: Jesus lebt, vergibt und rettet.', source: 'Apostelgeschichte 2,23–24 und 10,43' },
  ],
  treasureSprite: 'grain',
  sparks: [9000, 9400, 9800, 11150, 13790, 14800, 15200, 15600, 16000],
  sparkName: 'Korn',
  platforms: [{ at: 4760, w: 440, y: 84 }, { at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 17000, kind: 'catch', items: ['womanB', 'manB', 'rahelB', 'esauB', 'noomiB'],
    hint: { text: 'Alle haben Hunger! Tippe, wenn jemand im Ring ist, und gib Korn.', source: '1. Mose 41,56–57' },
    miss: { text: 'Da ist jemand leer ausgegangen! Er kommt noch einmal.', source: '1. Mose 41,56–57' },
    done: { text: 'Aus allen Ländern kommen Menschen, und alle bekommen Korn.', source: '1. Mose 41,57' },
  }],
  tricks: [    { at: 2700, hint: 'Die Karawane zieht nach Ägypten! Kamele, beladen mit Gewürzen.', source: '1. Mose 37,25', parts: [
      { t: 76, kind: 'camel', roll: 2 }, { t: 112, kind: 'jars' }, { t: 148, kind: 'camel', roll: 4 }, { t: 184, kind: 'rock' },
    ] },
    { at: 11450, hint: 'So viel Korn wie Sand am Meer! Über Säcke, Krüge und Karren.', source: '1. Mose 41,49', parts: [
      { t: 76, kind: 'sack' }, { t: 112, kind: 'cart', roll: 5 }, { t: 146, kind: 'sack' }, { t: 181, kind: 'jars' }, { t: 217, kind: 'sack' },
    ] },
    { at: 17550, hint: 'Wie im Traum: Die mageren Kühe laufen den fetten hinterher!', source: '1. Mose 41,20', parts: [
      { t: 76, kind: 'cow', roll: 1 }, { t: 111, kind: 'thinCow', roll: 4 }, { t: 147, kind: 'thinCow', roll: 3 },
    ] },
    { at: 20100, hint: 'In allen Ländern ist Hunger! Die Erde ist trocken und rissig.', source: '1. Mose 41,54', parts: [
      { t: 76, pit: 14 }, { t: 114, pit: 14 }, { t: 152, pit: 14 }, { t: 190, pit: 26 }, { t: 240, kind: 'thorns' }, { t: 276, kind: 'tumbleweed', roll: 4 }, { t: 311, kind: 'boulder' },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'boulder', 'tumbleweed'],
    ['jars', 'sack', 'cart'],
    ['rock', 'thistle', 'thorns', 'boulder', 'tumbleweed'],
  ],
  extra: {
    at: [6900], title: 'Im Gefängnis', length: 9000, land: jerusalem, from: 28000, hero: 'josephSlave', night: 0.3, item: 'lamp', obstacles: ['jar', 'jars', 'boulder'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Josef ist unschuldig im Gefängnis! Sammle Lampen, dann bleibt es hell.', source: '1. Mose 39,20 und 40,15' },
      { at: 3500, text: 'Aber Gott ist auch hier bei Josef.', source: '1. Mose 39,21' },
      { at: 6000, text: 'Josef erklärt zwei Gefangenen ihre Träume. Alles kommt genau so.', source: '1. Mose 40,5–22' },
    ],
    done: { text: 'Endlich lässt der Pharao Josef holen. Schnell heraus aus dem Gefängnis!', source: '1. Mose 41,14' },
  },
}
