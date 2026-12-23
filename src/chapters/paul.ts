import type { Chapter } from '../chapter.ts'

export const LIGHT = 5700
export const DAMASCUS = 8000
export const PRISON = 13700
export const SHIP = 17000
export const MALTA = 23150
export const ROME = 24800
export const HOUSE = 26000

export const paul: Chapter = {
  number: 24,
  title: 'Paulus',
  scene: 'Paulus läuft nach rechts auf der Straße nach Damaskus, reist durch viele Städte, fährt mit dem Schiff durch einen Sturm und kommt nach Rom',
  sections: [{ name: 'Damaskus', end: DAMASCUS }, { name: 'Unterwegs', end: SHIP }, { name: 'Nach Rom', end: HOUSE }],
  intro: [
    { text: 'Saulus glaubt nicht an Jesus. Er will die Christen in Damaskus gefangen nehmen.', source: 'Apostelgeschichte 9,1–2' },
    { text: 'Du bist Saulus. Später nennen dich alle Paulus.', source: 'Apostelgeschichte 13,9' },
    { text: 'Der Hohepriester gibt dir Briefe mit. Darin steht, dass du das darfst.', source: 'Apostelgeschichte 9,1–2', action: 'Tippe, um sie einzupacken' },
    { text: 'Straße, Schiff und Sturm: Hier brauchst du alles, was du gelernt hast! Finde das hier.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Saulus ist mit seinen Begleitern auf dem Weg nach Damaskus.', source: 'Apostelgeschichte 9,2–3' },
    { at: LIGHT, text: 'Seine Begleiter nehmen ihn an der Hand und führen ihn in die Stadt.', source: 'Apostelgeschichte 9,8' },
    { at: DAMASCUS, text: 'Hananias legt ihm die Hände auf. Saulus kann wieder sehen und lässt sich taufen!', source: 'Apostelgeschichte 9,17–18' },
    { at: 9900, text: 'Nun reist Paulus von Stadt zu Stadt und erzählt: Jesus starb für uns, und er lebt!', source: '1. Korinther 15,3–4' },
    { at: PRISON, text: 'In Philippi sperrt man Paulus und Silas ein. Um Mitternacht singen sie Lieder für Gott.', source: 'Apostelgeschichte 16,23–25' },
    { at: SHIP, text: 'Ein römischer Hauptmann bringt Paulus auf ein Schiff nach Rom.', source: 'Apostelgeschichte 27,1–2' },
    { at: 18150, text: 'Ein gewaltiger Sturm! Viele Tage lang sieht man weder Sonne noch Sterne.', source: 'Apostelgeschichte 27,14.20' },
    { at: 23000, text: 'Vor der Insel Malta zerbricht das Schiff. Aber alle 276 Menschen kommen heil an Land!', source: 'Apostelgeschichte 27,37–44' },
    { at: ROME, text: 'Endlich in Rom! Ein Soldat bewacht Paulus, aber jeder darf ihn besuchen.', source: 'Apostelgeschichte 28,16.30' },
  ],
  finds: [
    { name: 'Mantel', sprite: 'cloak', at: 1500, text: 'Ein Mantel! Als Stephanus für seinen Glauben starb, passte Saulus auf die Mäntel auf.', source: 'Apostelgeschichte 7,58–60' },
    { name: 'Rolle', sprite: 'scroll', at: 4700, text: 'Eine Schriftrolle! Saulus kennt Gottes Wort gut. Nur dass es von Jesus erzählt, weiß er noch nicht.', source: 'Apostelgeschichte 22,3 und Johannes 5,39' },
    { name: 'Korb', sprite: 'bigBasket', at: 10500, text: 'Ein Korb! Darin lassen Freunde Paulus nachts die Stadtmauer hinunter, als Feinde ihn suchen.', source: 'Apostelgeschichte 9,23–25' },
    { name: 'Kette', sprite: 'chain', at: 14600, text: 'Eine Kette! Bei einem Erdbeben fallen alle ab. Der Wärter fragt, wer ihn rettet, und glaubt an Jesus.', source: 'Apostelgeschichte 16,26–34' },
    { name: 'Anker', sprite: 'anchor', at: 19500, text: 'Ein Anker! Paulus macht allen Mut: Gott hat versprochen, dass keiner von uns stirbt.', source: 'Apostelgeschichte 27,22–29' },
    { name: 'Brief', sprite: 'letter', at: 24050, y: 8, text: 'Ein Brief! Was Paulus im Gefängnis an seine Freunde schrieb, steht heute in der Bibel.', source: 'Philipper 1,12–14' },
  ],
  questions: [
    {
      text: 'Saulus war gegen Jesus. Jetzt sitzt er drei Tage blind in Damaskus. Was tut Jesus?',
      answers: ['Er schickt ihm Hilfe', 'Er lässt ihn allein'], right: 0,
      yes: { text: 'Richtig! Jesus schickt Hananias und sagt: Saulus soll allen Völkern von mir erzählen.', source: 'Apostelgeschichte 9,10–15' },
      no: 'Noch nicht ganz: Jesus hat sogar für seine Feinde gebetet. Was braucht Saulus jetzt?',
    },
    {
      text: 'Paulus wird als Gefangener nach Rom gebracht. Warum verliert er nicht den Mut?',
      answers: ['Er hat ein starkes Schiff', 'Jesus hat ihm etwas gesagt'], right: 1,
      yes: { text: 'Richtig! Jesus sagte zu ihm: Hab Mut! Du sollst auch in Rom von mir erzählen.', source: 'Apostelgeschichte 23,11' },
      no: 'Noch nicht ganz: Auch ein starkes Schiff kann zerbrechen. Auf wen verlässt er sich?',
    },
  ],
  rescue: [
    { text: 'Wohin ist Saulus unterwegs, als er das Licht sieht?', answers: ['Nach Damaskus', 'Nach Bethlehem'], right: 0, source: 'Apostelgeschichte 9,3' },
    { text: 'Was tun Paulus und Silas nachts im Gefängnis?', answers: ['Sie schlafen', 'Sie singen für Gott'], right: 1, source: 'Apostelgeschichte 16,25' },
    { text: 'Vor welcher Insel zerbricht das Schiff?', answers: ['Vor Malta', 'Vor Kreta'], right: 0, source: 'Apostelgeschichte 27,41 und 28,1' },
  ],
  goal: { text: 'Geschafft! Zwei Jahre lang erzählt Paulus in Rom allen von Jesus, mutig und ungehindert.', source: 'Apostelgeschichte 28,30–31' },
  treasure: [
    { text: 'Paulus war ein Feind von Jesus. Jesus vergab ihm und machte ihn zu seinem Boten.', source: '1. Timotheus 1,12–16' },
    { text: 'Gott hatte Abraham versprochen: Durch dich werden alle Völker gesegnet. Jetzt geht es um die Welt!', source: '1. Mose 12,3 und Galater 3,8' },
    { text: 'Jesus starb für uns am Kreuz, und er lebt. Paulus schrieb: Nichts kann uns von Gottes Liebe trennen!', source: 'Römer 8,34–39' },
  ],
  treasureSprite: 'letter',
  still: {
    at: LIGHT,
    stages: [
      { text: 'Plötzlich ein helles Licht vom Himmel! Saulus fällt zu Boden. Bleib still und tippe nicht.', source: 'Apostelgeschichte 9,3–4' },
      { text: 'Eine Stimme sagt: Saul, Saul, warum verfolgst du mich?', source: 'Apostelgeschichte 9,4' },
      { text: 'Saulus fragt: Wer bist du, Herr? Die Stimme sagt: Ich bin Jesus, den du verfolgst.', source: 'Apostelgeschichte 9,5' },
    ],
    hush: { text: 'Bleib still liegen und hör gut zu!', source: '' },
    done: { text: 'Saulus steht auf, aber er ist blind. Folge dem Freund, der ihn führt, oben oder unten!', source: 'Apostelgeschichte 9,8' },
  },
  forks: [{ at: 6650, up: true }, { at: 7320, up: false }],
  serve: {
    from: 15600, to: 16850, guests: [15780, 15910, 16060, 16190, 16310, 16460, 16590, 16730],
    hint: { text: 'Erzähle von Jesus! Tippe immer dann, wenn du vor jemandem stehst.', source: 'Apostelgeschichte 17,17' },
    missed: { text: 'Vorbei! Dein Freund Silas redet mit ihnen. Achte auf den Nächsten.', source: '' },
    done: { text: 'Viele glauben an Jesus! Überall entstehen neue Gemeinden.', source: 'Apostelgeschichte 16,5' },
  },
  pace: [{ at: 0, speed: 6 }, { at: 20000, speed: 9 }, { at: 24300, speed: 9 }, { at: 25300, speed: 7 }],
  platforms: [{ at: 23560, w: 280, y: 84 }, { at: 23900, w: 360, y: 44 }],
  deeds: [{
    at: 24560, kind: 'pull', sprite: 'snake',
    hint: { text: 'Auf Malta beißt eine Giftschlange in die Hand von Paulus! Tippe schnell und schüttle sie ab.', source: 'Apostelgeschichte 28,3–5' },
    done: { text: 'Die Schlange fällt ins Feuer, und Paulus passiert nichts!', source: 'Apostelgeschichte 28,5' },
  }],
  tricks: [    { at: 2600, hint: 'Voller Wut eilt Saulus nach Damaskus!', source: 'Apostelgeschichte 9,1–2', parts: [
      { t: 76, kind: 'tumbleweed', roll: 4 }, { t: 112, kind: 'boulder' }, { t: 147, kind: 'scorpion', roll: 3 }, { t: 183, kind: 'stump' }, { t: 218, kind: 'tumbleweed', roll: 6 },
    ] },
    { at: 8550, hint: 'Paulus ist oft in Gefahr auf Flüssen! Spring von Stein zu Stein.', source: '2. Korinther 11,26', parts: [
      { t: 80, pit: 130 }, { t: 92, step: 22, y: 118 }, { t: 134, step: 22, y: 98 }, { t: 174, step: 22, y: 116 },
    ] },
    { at: 11700, hint: 'Zu Fuß über die Berge nach Antiochia! Steine rollen herab.', source: 'Apostelgeschichte 13,14', parts: [
      { t: 80, pit: 96 }, { t: 93, step: 21, y: 106 }, { t: 134, step: 20, y: 72 }, { t: 222, kind: 'rockfall', roll: 3 },
    ] },
    { at: 17550, hint: 'Der Wind kommt von vorn! Zwei schnelle Wellen, eine langsame.', source: 'Apostelgeschichte 27,4', parts: [
      { t: 76, kind: 'wave', roll: 6 }, { t: 110, kind: 'crest', roll: 3 }, { t: 145, kind: 'wave', roll: 1 },
    ] },
    { at: 20100, hint: 'Ein Sturm aus Nordosten reißt das Schiff mit! Welle um Welle.', source: 'Apostelgeschichte 27,14–15', parts: [
      { t: 76, kind: 'crest', roll: 2 }, { t: 112, kind: 'wave', roll: 6 }, { t: 147, kind: 'crest' }, { t: 182, kind: 'wave', roll: 3 }, { t: 217, kind: 'crest', roll: 5 }, { t: 252, kind: 'wave' }, { t: 287, kind: 'crest', roll: 3 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'tumbleweed', 'boulder', 'scorpion'],
    ['rock', 'jars', 'cart', 'stump', 'rockfall'],
    ['wave', 'crest', 'wave', 'fish'],
  ],
  extra: {
    at: [15100], title: 'Drei Gefahren', length: 8300, from: -9500, hero: 'paul', obstacles: ['rock', 'boulder'],
    story: [{ at: 0, text: 'Paulus reist und reist. Er schreibt von vielen Gefahren. Schaffst du drei?', source: '2. Korinther 11,26' }],
    tricks: [
      { at: 1000, hint: 'Gefahr auf Flüssen! Spring von Stein zu Stein.', parts: [
        { t: 80, pit: 130 }, { t: 94, step: 20, y: 116 }, { t: 134, step: 18, y: 88 }, { t: 174, step: 19, y: 124 },
      ] },
      { at: 3400, hint: 'Gefahr in der Wüste! Manche Büsche rollen, andere stehen fest.', parts: [
        { t: 76, kind: 'thorns' }, { t: 113, kind: 'tumbleweed', roll: 5 }, { t: 147, kind: 'scorpion' }, { t: 182, kind: 'tumbleweed', roll: 2 }, { t: 215, kind: 'thorns' },
      ] },
      { at: 5800, hint: 'Gefahr in der Stadt! Karren, Krüge und Tücher.', parts: [
        { t: 76, kind: 'cart', roll: 5 }, { t: 110, kind: 'boulder' }, { t: 146, kind: 'banner' }, { t: 180, kind: 'jars' }, { t: 214, kind: 'cart', roll: 3 },
      ] },
    ],
    done: { text: 'Später schreibt Paulus: Aus allem hat mich der Herr gerettet!', source: '2. Timotheus 3,11' },
  },
}
