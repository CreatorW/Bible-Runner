import type { Chapter } from '../chapter.ts'
import { nativity } from './nativity.ts'

/** Ein Schöpfungstag dauert so viele Pixel. */
export const DAY = 3000
export const HUMANS = 17800
export const GARDEN_END = 21000

export const creation: Chapter = {
  number: 1,
  title: 'Schöpfung',
  scene: 'Ein kleiner Lichtfunke läuft nach rechts durch die entstehende Welt',
  sections: [{ name: 'Tag 1–3', end: DAY * 3 }, { name: 'Tag 4–6', end: HUMANS }, { name: 'Garten', end: GARDEN_END }],
  intro: [
    { text: 'Ganz am Anfang war alles leer und dunkel. Aber Gott war da.', source: '1. Mose 1,1–2' },
    { text: 'Du bist ein kleiner Funke und darfst zuschauen, wie Gott die Welt erschafft. Bring dich zum Leuchten!', source: '', action: 'Tippe auf den Funken' },
    { text: 'Gott sprach, und es geschah. Spring jeden Tag nach dem, was Gott gemacht hat!', source: 'Psalm 33,9', finds: true },
  ],
  story: [
    { at: 0, text: 'Tag 1: Gott sprach: „Es werde Licht!“ Und es ward Licht.', source: '1. Mose 1,3' },
    { at: DAY, text: 'Tag 2: Gott macht den Himmel über dem Wasser.', source: '1. Mose 1,6–8' },
    { at: DAY * 2, text: 'Tag 3: Trockenes Land taucht aus dem Wasser auf. Überall wachsen Pflanzen!', source: '1. Mose 1,9–13' },
    { at: DAY * 3, text: 'Tag 4: Gott macht Sonne, Mond und Sterne.', source: '1. Mose 1,14–19' },
    { at: DAY * 4, text: 'Tag 5: Im Wasser wimmelt es von Fischen, und am Himmel fliegen Vögel.', source: '1. Mose 1,20–23' },
    { at: DAY * 5, text: 'Tag 6: Gott macht die Tiere auf dem Land. Und dann den Menschen!', source: '1. Mose 1,24–27' },
    { at: HUMANS, text: 'Tag 7: Alles ist fertig, und es ist sehr gut. Gott ruht.', source: '1. Mose 1,31 bis 2,3' },
  ],
  finds: [
    { name: 'Licht', sprite: 'light', at: 1500, text: 'Licht! Gott nennt das Licht Tag und die Finsternis Nacht.', source: '1. Mose 1,5' },
    { name: 'Wolke', sprite: 'cloud', at: 4500, text: 'Eine Wolke! Den weiten Raum über dir nennt Gott Himmel.', source: '1. Mose 1,8' },
    { name: 'Baum', sprite: 'tree', at: 7500, text: 'Ein Obstbaum! In seinen Früchten steckt Samen für neue Bäume.', source: '1. Mose 1,11–12' },
    { name: 'Sonne', sprite: 'sun', at: 10500, text: 'Die Sonne! Sie leuchtet am Tag. In der Nacht leuchten Mond und Sterne.', source: '1. Mose 1,16' },
    { name: 'Fisch', sprite: 'smallFish', at: 13900, text: 'Ein Fisch! Gott segnet die Tiere im Wasser: Es sollen viele werden.', source: '1. Mose 1,21–22' },
    { name: 'Löwe', sprite: 'lion', at: 16500, text: 'Ein Löwe! Gott macht jedes Tier auf seine eigene Art.', source: '1. Mose 1,25' },
  ],
  questions: [
    {
      text: 'Land, Meer und Pflanzen sind da. Was macht Gott als Nächstes, damit es Tag und Nacht, Sommer und Winter gibt?',
      answers: ['Sonne, Mond und Sterne', 'Eine große Uhr'], right: 0,
      yes: { text: 'Richtig! Die Lichter am Himmel zeigen Tage, Zeiten und Jahre an.', source: '1. Mose 1,14' },
      no: 'Noch nicht ganz: Schau in den Himmel! Was leuchtet dort am Tag und in der Nacht?',
    },
    {
      text: 'Adam und Eva sind da! Gott vertraut den Menschen seine Erde an. Was ist jetzt richtig?',
      answers: ['Alles für sich behalten', 'Den Garten gut pflegen'], right: 1,
      yes: { text: 'Richtig! Der Mensch soll den Garten bebauen und bewahren.', source: '1. Mose 2,15' },
      no: 'Noch nicht ganz: Die Erde gehört Gott, und er hat sie lieb. Wie geht man mit etwas Kostbarem um?',
    },
  ],
  rescue: [
    { text: 'Was erschafft Gott am ersten Tag?', answers: ['Das Licht', 'Die Tiere'], right: 0, source: '1. Mose 1,3–5' },
    { text: 'Wie nennt Gott den weiten Raum über dem Wasser?', answers: ['Garten', 'Himmel'], right: 1, source: '1. Mose 1,8' },
    { text: 'Was tut Gott am siebten Tag?', answers: ['Er ruht', 'Er macht die Sterne'], right: 0, source: '1. Mose 2,2' },
  ],
  goal: { text: 'Geschafft! Gott sah alles an, und es war sehr gut. Doch was glänzt da? Ein Schatz!', source: '1. Mose 1,31' },
  treasure: [
    { text: 'Weißt du noch? Am Anfang war alles dunkel. Dann sprach Gott, und es wurde hell.', source: '1. Mose 1,3' },
    { text: 'Die Bibel verrät: Jesus war schon damals bei Gott. Durch ihn ist alles gemacht!', source: 'Johannes 1,1–3 und 1,14' },
    { text: 'Viele Jahre später sagt Jesus: „Ich bin das Licht der Welt.“ Wer ihm nachfolgt, muss nicht im Dunkeln bleiben.', source: 'Johannes 8,12' },
  ],
  treasureSprite: 'light',
  sparks: [700, 2300, 3700, 8300, 9900, 11300, 14900, 15700, 17200],
  deeds: [{
    at: HUMANS, kind: 'catch', items: ['lamb', 'elephant', 'lion', 'camel', 'birdA'],
    hint: { text: 'Adam gibt jedem Tier seinen Namen! Tippe, wenn eines im Ring ist.', source: '1. Mose 2,19' },
    miss: { text: 'Ein Tier ist noch ohne Namen! Es kommt noch einmal.', source: '1. Mose 2,19' },
    done: { text: 'Jetzt hat jedes Tier seinen Namen.', source: '1. Mose 2,20' },
  }],
  tricks: [    { at: 5400, hint: 'Das trockene Land taucht auf! Spring von Fels zu Fels.', source: '1. Mose 1,9', parts: [
      { t: 76, kind: 'rock' }, { t: 112, kind: 'boulder' }, { t: 148, kind: 'rock' }, { t: 182, kind: 'boulder' },
    ] },
    { at: 11950, hint: 'Im Wasser wimmelt es! Unter den hohen Fischen durch, über die tiefen springen.', source: '1. Mose 1,20', parts: [
      { t: 76, kind: 'fish', hop: 1 }, { t: 112, kind: 'fish', hop: 0 }, { t: 152, kind: 'fish', hop: 1 }, { t: 186, kind: 'fish', hop: 0 },
    ] },
    { at: 18300, hint: 'Im Garten wachsen Bäume mit guten Früchten! Tippe unter den Zweigen nur ganz kurz.', source: '1. Mose 2,9', parts: [
      { t: 76, kind: 'rock' }, { t: 74, kind: 'vine', hang: 30 }, { t: 116, kind: 'bush' }, { t: 114, kind: 'vine', hang: 30 }, { t: 158, kind: 'boulder' }, { t: 200, kind: 'rock' }, { t: 198, kind: 'vine', hang: 30 }, { t: 238, kind: 'bush' }, { t: 236, kind: 'vine', hang: 30 },
    ] },
  ],
  extra: {
    at: [10950], title: 'Sterne in der Nacht', length: 9000, land: nativity, from: 27500, night: 0, item: 'star', obstacles: ['bush', 'rock', 'boulder'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Es ist Nacht. Fang die Sterne, dann bleibt es hell um dich!', source: '1. Mose 1,16' },
      { at: 3500, text: 'Gott macht auch ein kleineres Licht für die Nacht: den Mond.', source: '1. Mose 1,16' },
      { at: 6300, text: 'Die Lichter am Himmel zeigen Tage und Jahre an.', source: '1. Mose 1,14' },
    ],
    done: { text: 'Mond und Sterne leuchten über der Erde. Und Gott sieht, dass es gut ist.', source: '1. Mose 1,16–18' },
  },
}
