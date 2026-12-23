import type { Chapter } from '../chapter.ts'

export const LOSS = 2400
export const ASHES = 8000
export const FRIENDS = 13500
export const WHY = 17000
export const STORM = 22300
export const BLESSED = 26000

export const job: Chapter = {
  number: 7.5,
  title: 'Hiob',
  scene: 'Hiob läuft nach rechts, erst an seinen Herden vorbei, dann durch Staub und Asche bis in den Sturm, aus dem Gott redet',
  sections: [{ name: 'Alles verloren', end: ASHES }, { name: 'In der Asche', end: WHY }, { name: 'Im Sturm', end: BLESSED }],
  intro: [
    { text: 'Im Land Uz lebt Hiob. Er liebt Gott und will nichts Böses tun.', source: 'Hiob 1,1' },
    { text: 'Er hat zehn Kinder und sehr viele Tiere: Schafe, Kamele, Rinder und Esel.', source: 'Hiob 1,2–3' },
    { text: 'Früh am Morgen steht Hiob auf, bringt Opfer und betet für seine Kinder.', source: 'Hiob 1,5', action: 'Tippe und bring das Opfer' },
    { text: 'Der Satan behauptet: Hiob liebt Gott nur, weil es ihm gut geht! Hiob ahnt nichts davon.', source: 'Hiob 1,6–12' },
    { text: 'Finde unterwegs diese sechs Dinge.', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Hiob ist der reichste Mann weit und breit.', source: 'Hiob 1,3' },
    { at: LOSS, text: 'Ein Bote kommt angerannt: Räuber haben die Rinder und Esel geholt!', source: 'Hiob 1,14–15' },
    { at: 4300, text: 'Noch ein Bote, und noch einer! Auch die Schafe und Kamele sind weg.', source: 'Hiob 1,16–17' },
    { at: 7000, text: 'Dann das Schlimmste: Das Haus ist eingestürzt, und alle Kinder sind tot.', source: 'Hiob 1,18–19' },
    { at: ASHES, text: 'Hiob sagt: Der HERR hat gegeben, der HERR hat genommen. Der Name des HERRN sei gelobt!', source: 'Hiob 1,21' },
    { at: 9900, text: 'Jetzt wird Hiob auch noch schwer krank. Er sitzt in der Asche.', source: 'Hiob 2,7–8' },
    { at: FRIENDS, text: 'Drei Freunde kommen. Sieben Tage und Nächte sitzen sie bei ihm, und keiner sagt ein Wort.', source: 'Hiob 2,11–13' },
    { at: 15600, text: 'Dann reden sie doch: Du hast bestimmt etwas Böses getan!', source: 'Hiob 4,7–8 und 22,5' },
    { at: WHY, text: 'Hiob klagt laut und fragt Gott: Warum?', source: 'Hiob 7,20–21' },
    { at: 20800, text: 'Mitten im Leid sagt Hiob: Ich weiß, dass mein Erlöser lebt!', source: 'Hiob 19,25' },
    { at: STORM, text: 'Gott antwortet aus dem Sturm: Wo warst du, als ich die Erde gemacht habe?', source: 'Hiob 38,1–4' },
    { at: 24500, text: 'Hiob sagt: Bisher kannte ich dich nur vom Hörensagen. Jetzt habe ich dich gesehen!', source: 'Hiob 42,5' },
  ],
  finds: [
    { name: 'Schaf', sprite: 'lamb', at: 1800, text: 'Ein Schaf! Siebentausend davon gehören Hiob.', source: 'Hiob 1,3' },
    { name: 'Haus', sprite: 'house', at: 5000, text: 'Ein Haus! Hiobs Kinder feiern gern zusammen.', source: 'Hiob 1,4' },
    { name: 'Mantel', sprite: 'tornCloak', at: 9000, text: 'Ein zerrissener Mantel! So zeigt Hiob, wie traurig er ist.', source: 'Hiob 1,20' },
    { name: 'Träne', sprite: 'tear', at: 10300, text: 'Eine Träne! Hiob weint zu Gott.', source: 'Hiob 16,20' },
    { name: 'Buch', sprite: 'scroll', at: 19400, text: 'Ein Buch! Hiob wünscht sich, dass jemand seine Worte aufschreibt. Du kannst sie heute noch lesen.', source: 'Hiob 19,23' },
    { name: 'Stern', sprite: 'star', at: 24050, text: 'Ein Stern! Gott fragt: Kannst du die Sterne des Siebengestirns zusammenbinden?', source: 'Hiob 38,31' },
  ],
  questions: [
    {
      text: 'Hiob hat an einem einzigen Tag alles verloren. Was tut er?',
      answers: ['Er weint und betet Gott an', 'Er will nichts mehr von Gott wissen'], right: 0,
      yes: { text: 'Richtig! Hiob ist sehr traurig. Aber er fällt auf die Knie und betet.', source: 'Hiob 1,20–22' },
      no: 'Noch nicht ganz: Liebt Hiob Gott nur, wenn es ihm gut geht?',
    },
    {
      text: 'Die Freunde sagen: Wem es schlecht geht, der ist selbst schuld. Haben sie recht?',
      answers: ['Ja, Hiob war böse', 'Nein, Hiob hat das nicht verdient'], right: 1,
      yes: { text: 'Richtig! Gott sagt später zu den Freunden: Ihr habt nicht recht von mir geredet.', source: 'Hiob 42,7' },
      no: 'Noch nicht ganz: Was hat Gott selbst am Anfang über Hiob gesagt?',
    },
  ],
  rescue: [
    { text: 'In welchem Land lebt Hiob?', answers: ['Im Land Uz', 'In Ägypten'], right: 0, source: 'Hiob 1,1' },
    { text: 'Wie lange sitzen die Freunde still bei Hiob?', answers: ['Eine Stunde', 'Sieben Tage und Nächte'], right: 1, source: 'Hiob 2,13' },
    { text: 'Woraus redet Gott mit Hiob?', answers: ['Aus dem Sturm', 'Aus einem Brunnen'], right: 0, source: 'Hiob 38,1' },
  ],
  goal: { text: 'Geschafft! Gott gibt Hiob doppelt so viel, wie er hatte, und noch einmal zehn Kinder.', source: 'Hiob 42,10–13' },
  treasure: [
    { text: 'Gott hat Hiob nicht erklärt, warum er leiden musste. Aber er kam und redete mit ihm.', source: 'Hiob 38,1 und 42,5' },
    { text: 'Hiob wusste: Mein Erlöser lebt!', source: 'Hiob 19,25' },
    { text: 'Heute kennen wir seinen Namen: Jesus. Er hat selbst gelitten, ohne schuld zu sein. Und er lebt!', source: '1. Petrus 2,22–24 und Offenbarung 1,18' },
  ],
  treasureSprite: 'heart',
  deeds: [
    {
      at: 11050, kind: 'hold', sprite: 'heart',
      hint: { text: 'Hältst du immer noch an Gott fest? Halte und lass los, damit das Herz im goldenen Bereich bleibt.', source: 'Hiob 2,9' },
      miss: { text: 'Halt fest, Hiob!', source: 'Hiob 2,9' },
      done: { text: 'Hiob sagt: Haben wir Gutes von Gott bekommen, sollen wir dann das Schwere nicht auch annehmen?', source: 'Hiob 2,10' },
    },
    {
      at: 25300, kind: 'catch', items: ['josephSlaveB', 'boasB', 'josefB'],
      hint: { text: 'Hiob betet für seine drei Freunde, obwohl sie ihm wehgetan haben. Tippe, wenn einer im Ring ist.', source: 'Hiob 42,8–10' },
      miss: { text: 'Auch für ihn! Er kommt noch einmal.', source: 'Hiob 42,8' },
      done: { text: 'Gott hört Hiobs Gebet und vergibt den Freunden.', source: 'Hiob 42,9' },
    },
  ],
  tricks: [
    { at: 2900, hint: 'Die Tiere laufen davon! Rinder und Kamele kommen dir entgegen.', source: 'Hiob 1,14–17', parts: [
      { t: 76, kind: 'cow', roll: 2 }, { t: 111, kind: 'cow', roll: 4 }, { t: 147, kind: 'camel', roll: 1 }, { t: 183, kind: 'camel', roll: 5 },
    ] },
    { at: 5600, hint: 'Ein gewaltiger Wind kommt von der Wüste her!', source: 'Hiob 1,19', parts: [
      { t: 76, kind: 'tumbleweed', roll: 6 }, { t: 112, kind: 'planks' }, { t: 147, kind: 'tumbleweed', roll: 3 }, { t: 183, kind: 'bricks' },
    ] },
    { at: 11850, hint: 'Hiob sitzt zwischen Asche und Scherben.', source: 'Hiob 2,8', parts: [
      { t: 76, kind: 'jars' }, { t: 111, kind: 'rock' }, { t: 146, kind: 'jars' }, { t: 182, kind: 'boulder' },
    ] },
    { at: 14300, hint: 'Von weit her kommen Elifas, Bildad und Zofar.', source: 'Hiob 2,11', parts: [
      { t: 76, kind: 'camel', roll: 2 }, { t: 112, kind: 'boulder' }, { t: 148, kind: 'camel', roll: 4 },
    ] },
    { at: 17500, hint: 'Hiob klagt: Gott hat mir den Weg vermauert, ich komme nicht weiter!', source: 'Hiob 19,8', parts: [
      { t: 76, kind: 'bricks' }, { t: 112, kind: 'pillar' }, { t: 148, kind: 'bricks' }, { t: 184, kind: 'boulder' },
    ] },
    { at: 22000, hint: 'Der Sturm! Alles fliegt dir entgegen.', source: 'Hiob 38,1', parts: [
      { t: 76, kind: 'tumbleweed', roll: 5 }, { t: 112, kind: 'tumbleweed', roll: 2 }, { t: 146, kind: 'bush' }, { t: 181, kind: 'tumbleweed', roll: 6 },
    ] },
  ],
  obstacles: [
    ['rock', 'bush', 'cow', 'jars'],
    ['rock', 'jars', 'boulder', 'thorns'],
    ['tumbleweed', 'rock', 'boulder', 'bush'],
  ],
  extra: {
    at: [20600], title: 'Mein Erlöser lebt', length: 99999, from: 17500, hero: 'hiobAsh', pace: [{ at: 0, speed: 5.5 }],
    verse: [['Ich', 'Du'], ['weiß,', 'träume,'], ['dass', 'ob'], ['mein', 'kein'], ['Erlöser', 'Nachbar'], ['lebt.', 'schläft.']],
    story: [{ at: 0, text: 'Merke dir den Vers!', source: 'Hiob 19,25' }],
    done: { text: 'Hiob sagt: „Ich weiß, dass mein Erlöser lebt.“', source: 'Hiob 19,25' },
  },
}
