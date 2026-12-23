import type { Chapter } from '../chapter.ts'

export const DESCENT = 8000
export const GATE = 17000
export const SIGNS_AT = 20800
export const THRONE = 26000

export const newCreation: Chapter = {
  number: 25,
  title: 'Neue Schöpfung',
  scene: 'Der Lichtfunke läuft durch die neue Erde. Menschen aus allen Geschichten laufen mit und springen mit ihm. Eine goldene Stadt kommt vom Himmel herab',
  sections: [{ name: 'Alles neu', end: DESCENT }, { name: 'Zur Stadt', end: GATE }, { name: 'Zu Hause', end: THRONE }],
  intro: [
    { text: 'Johannes ist auf der Insel Patmos. Jesus zeigt ihm, wie Gott am Ende alles neu macht.', source: 'Offenbarung 1,1.9 und 21,5' },
    { text: 'Du bist wieder der kleine Funke vom Anfang. Bring dich zum Leuchten!', source: '', action: 'Tippe auf den Funken' },
    { text: 'Heute gibt es keine Hindernisse. Spring nach den Lichtern, und alle springen mit! Finde das hier.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Johannes sieht einen neuen Himmel und eine neue Erde.', source: 'Offenbarung 21,1' },
    { at: 900, text: 'Schau, wer mitkommt! Sie alle haben Gott vertraut.', source: 'Hebräer 11 und Offenbarung 7,9' },
    { at: 3900, text: 'Gott sagt: „Siehe, ich mache alles neu!“', source: 'Offenbarung 21,5' },
    { at: 6400, text: 'Sogar der Löwe frisst jetzt Stroh. Keiner tut dem anderen mehr weh.', source: 'Jesaja 65,25' },
    { at: DESCENT, text: 'Die Stadt heißt das neue Jerusalem. Sie strahlt wie ein Edelstein.', source: 'Offenbarung 21,2.11' },
    { at: 9500, text: 'Zwölf Tore hat sie, auf jeder Seite drei. Sie werden nie zugemacht.', source: 'Offenbarung 21,12–13.25' },
    { at: 12900, text: 'Menschen aus allen Völkern und Sprachen sind da. Niemand kann sie zählen!', source: 'Offenbarung 7,9' },
    { at: GATE, text: 'Die Straße ist aus Gold, und es wird nie mehr Nacht.', source: 'Offenbarung 21,21.25' },
    { at: 20300, text: 'Regenbogen, Stern, Tafeln, Krone und Kelch: Gott hat alle seine Versprechen gehalten!', source: '2. Korinther 1,20' },
    { at: 23000, text: 'Ein Fluss fließt vom Thron Gottes, klar wie Kristall.', source: 'Offenbarung 22,1' },
    { at: 24900, text: 'Alle dürfen Gott sehen und für immer bei ihm sein.', source: 'Offenbarung 22,4–5' },
  ],
  finds: [
    { name: 'Träne', sprite: 'tear', at: 1800, text: 'Eine Träne! Gott wischt alle Tränen ab. Es gibt keinen Tod und keinen Schmerz mehr.', source: 'Offenbarung 21,4' },
    { name: 'Palmzweig', sprite: 'palmBranch', at: 5000, text: 'Ein Palmzweig! Alle halten einen in der Hand und jubeln Gott und Jesus zu.', source: 'Offenbarung 7,9–10' },
    { name: 'Perle', sprite: 'pearl', at: 10500, text: 'Eine Perle! Jedes Tor der Stadt ist aus einer einzigen riesigen Perle.', source: 'Offenbarung 21,21' },
    { name: 'Edelstein', sprite: 'gem', at: 14500, text: 'Ein Edelstein! Die Mauer steht auf zwölf Steinen. Darauf stehen die Namen der zwölf Apostel.', source: 'Offenbarung 21,14.19' },
    { name: 'Wasser', sprite: 'waterJar', at: 19500, text: 'Wasser des Lebens! Wer Durst hat, darf kommen. Es ist ein Geschenk.', source: 'Offenbarung 22,17' },
    { name: 'Baum', sprite: 'tree', at: 24050, text: 'Der Baum des Lebens! Er trägt jeden Monat Früchte. Seine Blätter heilen die Völker.', source: 'Offenbarung 22,2' },
  ],
  questions: [
    {
      text: 'Alles ist neu und schön. Wo will Gott jetzt wohnen?',
      answers: ['Weit weg über den Wolken', 'Mitten bei den Menschen'], right: 1, parts: true,
      yes: { text: 'Richtig! Die Stadt kommt vom Himmel herab, und Gott wohnt bei den Menschen.', source: 'Offenbarung 21,2–3' },
      no: 'Noch nicht ganz: Denk an das Zelt in der Wüste und an Jesus in der Krippe. Was will Gott?',
    },
    {
      text: 'Diese Stadt braucht keine Sonne und keinen Mond. Woher kommt ihr Licht?',
      answers: ['Von Gott und von Jesus', 'Von tausend Lampen'], right: 0,
      yes: { text: 'Richtig! Gott selbst macht sie hell, und Jesus ist ihr Licht.', source: 'Offenbarung 21,23' },
      no: 'Noch nicht ganz: Denk an den Schatz aus dem ersten Level. Wer ist das Licht der Welt?',
    },
  ],
  goal: { text: 'Geschafft! Gott wohnt bei den Menschen, und alles ist neu. Der letzte Schatz wartet!', source: 'Offenbarung 21,3–5' },
  treasure: [
    { text: 'Weißt du noch? In Eden war der Weg zum Baum des Lebens versperrt. Jetzt ist er offen!', source: '1. Mose 3,24 und Offenbarung 22,14' },
    { text: 'Jesus hat den Weg frei gemacht. Er starb für uns am Kreuz, und er lebt für immer.', source: 'Offenbarung 1,18 und 5,9' },
    { text: 'Jesus sagt: „Ja, ich komme bald.“ Und er lädt auch dich ein: Komm!', source: 'Offenbarung 22,17.20' },
  ],
  treasureSprite: 'light',
  // Die Ketten bei 2900, 11700 und 20600 gelingen nur im Takt. Wer etwas verpasst, läuft einfach weiter.
  sparks: [800, 2900, 3190, 3480, 3770, 4400, 6200, 6520, 7100, 8900, 9220, 9540, 11700, 12020, 12340, 12660, 12980, 13600, 15300, 15640, 15980, 16320, 18100, 18450, 18800, 20600, 20960, 21320, 21680, 22040, 22400, 23000, 25200],
  sparkName: 'Lichter',
  tricks: [],
  extra: {
    at: [25550], title: 'Keine Tränen mehr', length: 99999, from: 27500, pace: [{ at: 0, speed: 5.5 }],
    verse: [['Und Gott', 'Und keiner'], ['wird', 'wollte'], ['abwischen', 'vergessen'], ['alle', 'wenige'], ['Tränen', 'Steine'], ['von ihren', 'vor fremden'], ['Augen', 'Türen']],
    story: [{ at: 0, text: 'Merke dir den Vers!', source: 'Offenbarung 21,4' }],
    done: { text: 'Kein Tod, kein Leid und kein Schmerz mehr. Alles ist neu!', source: 'Offenbarung 21,4–5' },
  },
}
