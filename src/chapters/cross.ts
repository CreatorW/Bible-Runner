import type { Chapter } from '../chapter.ts'

export const TURN = 1200
export const GOLGOTHA = 1800
export const DARK = 3600
export const CURTAIN = 5000
export const TOMB = 6900

export const cross: Chapter = {
  number: 21,
  title: 'Kreuz',
  scene: 'Simon von Kyrene trägt langsam das Kreuz hinter Jesus her. Auf einem Hügel stehen drei Kreuze, es wird dunkel, zuletzt kommt ein Grab im Felsen',
  sections: [{ name: 'Kreuz', end: TOMB }],
  intro: [
    { text: 'In der Nacht wird Jesus gefangen genommen. Er hat nichts Böses getan. Trotzdem soll er sterben.', source: 'Lukas 22,54 und 23,22–25' },
    { text: 'Du bist Simon aus Kyrene und kommst gerade vom Feld. Soldaten halten dich an.', source: 'Lukas 23,26' },
    { text: 'Du sollst das Kreuz für Jesus tragen.', source: 'Markus 15,21', action: 'Tippe, um es aufzuheben' },
    { text: 'Heute gibt es nichts zu sammeln und nichts zu gewinnen. Geh einfach mit.', source: '' },
  ],
  story: [
    { at: 0, text: 'Simon trägt das Kreuz hinter Jesus her.', source: 'Lukas 23,26' },
    { at: 600, text: 'Viele Menschen gehen mit. Frauen weinen um Jesus.', source: 'Lukas 23,27' },
    { at: TURN, text: 'Jesus dreht sich zu ihnen um und sagt: Weint nicht über mich.', source: 'Lukas 23,28' },
    { at: GOLGOTHA, text: 'Auf dem Hügel Golgatha kreuzigen sie Jesus, und neben ihm zwei Verbrecher.', source: 'Markus 15,22–27' },
    { at: 2400, text: 'Jesus betet: Vater, vergib ihnen! Sie wissen nicht, was sie tun.', source: 'Lukas 23,34' },
    { at: 3000, text: 'Einer neben ihm bittet: Denk an mich! Jesus sagt: Heute wirst du mit mir im Paradies sein.', source: 'Lukas 23,42–43' },
    { at: DARK, text: 'Mitten am Tag wird es dunkel im ganzen Land, drei Stunden lang.', source: 'Lukas 23,44' },
    { at: 4300, text: 'Jesus ruft: Vater, in deine Hände lege ich mein Leben. Dann stirbt er.', source: 'Lukas 23,46' },
    { at: CURTAIN, text: 'Im Tempel reißt der Vorhang entzwei, von oben bis unten.', source: 'Markus 15,38' },
    { at: 5600, text: 'Der römische Hauptmann sagt: Dieser Mensch war wirklich Gottes Sohn!', source: 'Markus 15,39' },
    { at: 6200, text: 'Josef aus Arimathäa legt Jesus in ein Grab im Felsen. Ein Stein kommt davor.', source: 'Markus 15,43–46' },
  ],
  finds: [],
  questions: [],
  tricks: [],
  goal: { text: 'Das Grab ist zu. Der Sabbat beginnt, und alle ruhen.', source: 'Lukas 23,54–56' },
  treasure: [
    { text: 'Warum ist das geschehen? Jesus hat unsere Schuld auf sich genommen, damit wir Frieden mit Gott haben.', source: 'Jesaja 53,5 und 1. Petrus 2,24' },
    { text: 'Seit Adam und Eva war der Weg zu Gott versperrt. Der Vorhang ist zerrissen: Jetzt ist er offen!', source: '1. Mose 3,24 und Hebräer 10,19–20' },
    { text: 'So sehr liebt Gott die Welt. Und so sehr liebt er dich.', source: 'Johannes 3,16' },
  ],
  walk: { silentFrom: DARK, text: 'Das ist nicht das Ende. Jesus hatte gesagt: Am dritten Tag werde ich auferstehen.', source: 'Lukas 18,33' },
  pace: [{ at: 0, speed: 2 }],
}
