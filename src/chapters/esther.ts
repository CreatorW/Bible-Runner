import type { Chapter } from '../chapter.ts'

export const DANGER = 8000
export const THRONE = 17000
export const NIGHT = 20000
export const FEAST = 26000

export const esther: Chapter = {
  number: 16.5,
  title: 'Ester',
  scene: 'Ester läuft nach rechts durch den Palast von Susa, durch die trauernde Stadt und bis vor den Thron des Königs',
  sections: [{ name: 'Der Palast', end: DANGER }, { name: 'In Gefahr', end: THRONE }, { name: 'Rettung', end: FEAST }],
  intro: [
    { text: 'Viele Juden leben noch immer weit weg von Jerusalem, im riesigen Reich der Perser.', source: 'Ester 1,1 und 3,8' },
    { text: 'Ester hat keine Eltern mehr. Ihr Cousin Mordechai sorgt für sie wie für eine eigene Tochter.', source: 'Ester 2,7' },
    { text: 'König Ahasveros sucht eine neue Königin. Er wählt Ester!', source: 'Ester 2,17', action: 'Tippe und setz Ester die Krone auf' },
    { text: 'Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Ester wohnt im Palast von Susa. Dass sie Jüdin ist, sagt sie keinem.', source: 'Ester 2,8–10' },
    { at: 5700, text: 'Am Tor hört Mordechai etwas Schlimmes: Zwei Männer wollen den König töten!', source: 'Ester 2,21' },
    { at: DANGER, text: 'Haman ist der mächtigste Mann beim König. Mordechai verbeugt sich nicht vor ihm. Da will Haman alle Juden töten lassen!', source: 'Ester 3,1–6' },
    { at: 11300, text: 'Mordechai lässt Ester sagen: Vielleicht bist du genau für diese Zeit Königin geworden!', source: 'Ester 4,14' },
    { at: 13500, text: 'Wer ungerufen zum König kommt, muss sterben. Außer der König streckt ihm sein goldenes Zepter entgegen.', source: 'Ester 4,11' },
    { at: 15600, text: 'Seit dreißig Tagen hat der König Ester nicht mehr gerufen.', source: 'Ester 4,11' },
    { at: THRONE, text: 'Der König ist freundlich zu ihr. Ester lädt ihn und Haman zum Essen ein.', source: 'Ester 5,2–4' },
    { at: NIGHT, text: 'In der Nacht kann der König nicht schlafen. Er lässt sich vorlesen und hört, dass Mordechai ihn gerettet hat.', source: 'Ester 6,1–3' },
    { at: 21600, text: 'Beim zweiten Essen sagt Ester: Man will mich und mein Volk töten. Der Feind ist Haman!', source: 'Ester 7,1–6' },
    { at: 24800, text: 'Haman hat keine Macht mehr. Ein neuer Brief geht ins ganze Land: Die Juden dürfen sich wehren!', source: 'Ester 8,1–11' },
  ],
  finds: [
    { name: 'Öl', sprite: 'oil', at: 1800, text: 'Duftendes Öl! Ein Jahr lang werden die Mädchen im Palast damit gepflegt.', source: 'Ester 2,12' },
    { name: 'Tor', sprite: 'gate', at: 5000, text: 'Ein Tor! Hier am Königstor sitzt Mordechai.', source: 'Ester 2,19' },
    { name: 'Ring', sprite: 'ring', at: 9000, text: 'Ein Siegelring! Der König gibt ihn Haman. Später bekommt ihn Mordechai.', source: 'Ester 3,10 und 8,2' },
    { name: 'Trauersack', sprite: 'sackcloth', at: 10500, text: 'Ein Kleid aus grobem Stoff! Mordechai zieht es an, weil er so traurig ist.', source: 'Ester 4,1' },
    { name: 'Buch', sprite: 'scroll', at: 19400, text: 'Ein Buch! Darin steht, was Mordechai für den König getan hat.', source: 'Ester 6,1–2' },
    { name: 'Lose', sprite: 'lots', at: 24050, text: 'Lose! Damit suchte Haman den Tag für seinen Plan aus. Ein Los heißt Pur, darum heißt das Fest Purim.', source: 'Ester 3,7 und 9,24–26' },
  ],
  questions: [
    {
      text: 'Mordechai weiß, dass zwei Männer den König töten wollen. Was macht er?',
      answers: ['Er sagt es Ester', 'Er behält es für sich'], right: 0,
      yes: { text: 'Richtig! Ester warnt den König und sagt, dass sie es von Mordechai weiß.', source: 'Ester 2,22–23' },
      no: 'Noch nicht ganz: Wer kann den König schnell warnen?',
    },
    {
      text: 'Ihr Volk ist in Gefahr. Aber Ester darf nicht einfach zum König. Was tut sie?',
      answers: ['Sie versteckt sich', 'Alle fasten, dann geht sie hin'], right: 1,
      yes: { text: 'Richtig! Drei Tage fasten alle. Ester sagt: Ich gehe zum König. Komme ich um, so komme ich um!', source: 'Ester 4,16' },
      no: 'Noch nicht ganz: Was hat Mordechai zu ihr gesagt?',
    },
  ],
  rescue: [
    { text: 'Wer sorgt für Ester, als sie keine Eltern mehr hat?', answers: ['Mordechai', 'Haman'], right: 0, source: 'Ester 2,7' },
    { text: 'Was streckt der König Ester entgegen?', answers: ['Sein Schwert', 'Sein goldenes Zepter'], right: 1, source: 'Ester 5,2' },
    { text: 'Welches Fest erinnert an diese Geschichte?', answers: ['Purim', 'Das Passafest'], right: 0, source: 'Ester 9,26' },
  ],
  goal: { text: 'Geschafft! Das Volk ist gerettet. Aus Trauer wird Freude, und alle feiern das Purimfest.', source: 'Ester 9,20–28' },
  treasure: [
    { text: 'Im Buch Ester kommt das Wort „Gott“ nicht vor. Trotzdem wird sein Volk gerettet, immer im richtigen Moment.', source: 'Ester 4,14 und 6,1' },
    { text: 'Ester wagte ihr Leben und bat beim König für ihr Volk.', source: 'Ester 4,16 und 7,3' },
    { text: 'Jesus hat sein Leben für uns gegeben. Und er bittet bei Gott für uns.', source: 'Johannes 10,11 und Römer 8,34' },
  ],
  treasureSprite: 'crown',
  deeds: [{
    at: THRONE, kind: 'hold', sprite: 'sceptre',
    hint: { text: 'Mut, Ester! Halte und lass los, damit das Zepter im goldenen Bereich bleibt.', source: 'Ester 5,1–2' },
    miss: { text: 'Nicht weglaufen, Ester! Der König hat dich schon gesehen.', source: 'Ester 5,2' },
    done: { text: 'Der König streckt sein goldenes Zepter aus, und Ester berührt die Spitze.', source: 'Ester 5,2' },
  }],
  tricks: [
    { at: 2900, hint: 'Weiße und blaue Tücher hängen zwischen Säulen aus Marmor! Unter den Tüchern nicht springen.', source: 'Ester 1,6', parts: [
      { t: 76, kind: 'pillar' }, { t: 114, kind: 'banner' }, { t: 152, kind: 'pillar' }, { t: 188, kind: 'jars' },
    ] },
    { at: 5850, hint: 'Mordechai geht jeden Tag am Hof vorbei und fragt, wie es Ester geht.', source: 'Ester 2,11', parts: [
      { t: 76, kind: 'jars' }, { t: 111, kind: 'cart', roll: 4 }, { t: 147, kind: 'pillar' }, { t: 183, kind: 'cart', roll: 2 },
    ] },
    { at: 11700, hint: 'Boten bringen Hamans Brief in alle Länder! Sie haben es eilig.', source: 'Ester 3,13–15', parts: [
      { t: 76, kind: 'cart', roll: 5 }, { t: 112, kind: 'camel', roll: 3 }, { t: 147, kind: 'jars' }, { t: 182, kind: 'camel', roll: 6 },
    ] },
    { at: 14400, hint: 'In allen Städten weinen und fasten die Juden. Weiter, Ester!', source: 'Ester 4,3', parts: [
      { t: 76, kind: 'sack' }, { t: 111, kind: 'jars' }, { t: 146, kind: 'boulder' }, { t: 182, kind: 'sack' }, { t: 217, kind: 'jars' },
    ] },
    { at: 17500, hint: 'Ester lässt ein Festessen vorbereiten! Zwischen Krügen und Säulen hindurch.', source: 'Ester 5,4–5', parts: [
      { t: 76, kind: 'jars' }, { t: 112, kind: 'pillar' }, { t: 150, kind: 'banner' }, { t: 188, kind: 'jars' },
    ] },
    { at: 22300, hint: 'Eilboten auf den schnellsten Tieren des Königs! Alle sollen es wissen.', source: 'Ester 8,10.14', parts: [
      { t: 76, kind: 'camel', roll: 6 }, { t: 111, kind: 'camel', roll: 3 }, { t: 146, kind: 'cart', roll: 6 },
    ] },
  ],
  obstacles: [
    ['jars', 'pillar', 'banner', 'bush'],
    ['jars', 'cart', 'bricks', 'banner', 'sack'],
    ['jars', 'pillar', 'cart', 'banner'],
  ],
  extra: {
    at: [20600], title: 'Ehre für Mordechai', length: 8000, from: 9200, hero: 'mordechai', crew: ['haman'], item: 'flower', obstacles: ['jars', 'cart', 'sack'],
    sparks: [1500, 2900, 6300],
    story: [
      { at: 0, text: 'Mordechai trägt die Kleider des Königs. Und ausgerechnet Haman muss ihn durch die Stadt führen!', source: 'Ester 6,10–11' },
      { at: 3800, text: 'Haman muss laut rufen: So geht es dem Mann, den der König ehren will!', source: 'Ester 6,11' },
    ],
    done: { text: 'Danach geht Mordechai zurück ans Tor, und Haman eilt traurig nach Hause.', source: 'Ester 6,12' },
  },
}
