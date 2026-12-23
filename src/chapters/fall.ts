import type { Chapter } from '../chapter.ts'

export const CALLED = 8000
export const GATE = 17000
export const FIELD_END = 26000

export const fall: Chapter = {
  number: 2,
  title: 'Sündenfall',
  scene: 'Adam und Eva laufen nach rechts aus dem Garten Eden hinaus',
  sections: [{ name: 'Versteck', end: CALLED }, { name: 'Abschied', end: GATE }, { name: 'Dornen', end: FIELD_END }],
  intro: [
    { text: 'Im Garten Eden war alles gut. Nur von einem einzigen Baum sollten Adam und Eva nicht essen.', source: '1. Mose 2,16–17' },
    { text: 'Da kam die Schlange und log. Adam und Eva glaubten ihr mehr als Gott und aßen von der Frucht.', source: '1. Mose 3,1–6' },
    { text: 'Auf einmal schämten sie sich. Hilf ihnen, Kleider aus Feigenblättern zu machen!', source: '1. Mose 3,7', action: 'Tippe für die Blätter' },
    { text: 'Etwas Gutes ist zerbrochen, und die Farben verblassen. Lauf los und finde diese sechs Dinge!', source: '', finds: true },
  ],
  story: [
    { at: 0, text: 'Adam und Eva haben Angst. Sie verstecken sich vor Gott zwischen den Bäumen.', source: '1. Mose 3,8' },
    { at: 2500, text: 'Unter den Ranken einfach durchlaufen. Dort nicht springen!', source: '1. Mose 3,8' },
    { at: CALLED, text: 'Adam gibt Eva die Schuld, und Eva gibt sie der Schlange. Nun wachsen Dornen und Disteln.', source: '1. Mose 3,12–18' },
    { at: 12000, text: 'Adam und Eva müssen den Garten verlassen.', source: '1. Mose 3,23' },
    { at: GATE, text: 'Engel und ein flammendes Schwert bewachen jetzt den Garten.', source: '1. Mose 3,24' },
    { at: 20500, text: 'Der Boden ist hart und voller Dornen. Gebt nicht auf!', source: '1. Mose 3,17–19' },
  ],
  finds: [
    { name: 'Blatt', sprite: 'leaf', at: 1800, text: 'Ein Feigenblatt! Damit wollten Adam und Eva sich bedecken.', source: '1. Mose 3,7' },
    { name: 'Wind', sprite: 'wind', at: 5000, text: 'Der Abendwind! Da hörten sie, wie Gott durch den Garten ging.', source: '1. Mose 3,8' },
    { name: 'Zusage', sprite: 'star', at: 10500, text: 'Gottes Zusage! Eines Tages wird ein Nachkomme der Frau die Schlange besiegen.', source: '1. Mose 3,15' },
    { name: 'Herz', sprite: 'heart', at: 14000, text: 'Ein Herz! Adam nennt seine Frau Eva, die Mutter aller Menschen.', source: '1. Mose 3,20' },
    { name: 'Fell', sprite: 'fur', at: 19500, text: 'Kleider aus Fell! Gott selbst hat sie für Adam und Eva gemacht.', source: '1. Mose 3,21' },
    { name: 'Ähre', sprite: 'grain', at: 23000, text: 'Eine Ähre! Für ihr Brot müssen die Menschen nun hart arbeiten.', source: '1. Mose 3,19' },
  ],
  questions: [
    {
      text: 'Gott ruft: „Wo bist du?“ Adam und Eva haben etwas falsch gemacht. Was ist jetzt richtig?',
      answers: ['Noch tiefer verstecken', 'Hingehen und alles sagen'], right: 1,
      yes: { text: 'Richtig! Gott sucht Adam und Eva, weil sie ihm wichtig sind. Ihm darf man alles sagen.', source: '1. Mose 3,9' },
      no: 'Noch nicht ganz: Vor Gott kann sich niemand verstecken. Und er sucht dich, weil du ihm wichtig bist!',
    },
    {
      text: 'Adam und Eva müssen aus dem Garten hinaus. Hat Gott sie jetzt vergessen?',
      answers: ['Nein, er sorgt für sie', 'Ja, sie sind ihm egal'], right: 0,
      yes: { text: 'Richtig! Gott macht ihnen Kleider aus Fell. Er sorgt weiter für sie.', source: '1. Mose 3,21' },
      no: 'Noch nicht ganz: Ihr Fehler hat Folgen, aber Gott hat sie trotzdem lieb. Überlege noch einmal!',
    },
  ],
  rescue: [
    { text: 'Womit bedecken sich Adam und Eva zuerst?', answers: ['Mit Schafwolle', 'Mit Feigenblättern'], right: 1, source: '1. Mose 3,7' },
    { text: 'Wer bewacht den Weg zum Baum des Lebens?', answers: ['Engel mit einem flammenden Schwert', 'Ein Löwe'], right: 0, source: '1. Mose 3,24' },
    { text: 'Was bedeutet der Name Eva?', answers: ['Königin im Garten', 'Mutter aller Menschen'], right: 1, source: '1. Mose 3,20' },
  ],
  goal: { text: 'Geschafft! Das Leben draußen ist schwer, aber Gott lässt die Menschen nicht allein. Was glänzt da zwischen den Dornen?', source: '1. Mose 3,21' },
  treasure: [
    { text: 'Weißt du noch? Gott versprach: Ein Nachkomme der Frau wird der Schlange den Kopf zertreten.', source: '1. Mose 3,15' },
    { text: 'Dieser Nachkomme ist Jesus. Adam hörte nicht auf Gott, aber Jesus tat immer, was Gott wollte.', source: 'Galater 4,4 und Römer 5,19' },
    { text: 'Am Kreuz trug Jesus eine Krone aus Dornen. Er hat das Böse besiegt und macht den Weg zu Gott wieder frei.', source: 'Johannes 19,2 und 14,6' },
  ],
  treasureSprite: 'star',
  deeds: [{
    at: 18850, kind: 'pull', sprite: 'thorns',
    hint: { text: 'Dornen auf dem Acker! Tippe ganz schnell und reiß sie heraus.', source: '1. Mose 3,18–19' },
    done: { text: 'Geschafft! Das Brot kostet jetzt viel Schweiß.', source: '1. Mose 3,19' },
  }],
  tricks: [    { at: 2900, hint: 'Schnell zwischen die Bäume! Tippe unter den Zweigen nur ganz kurz.', source: '1. Mose 3,8', parts: [
      { t: 76, kind: 'rock' }, { t: 74, kind: 'vine', hang: 30 }, { t: 116, kind: 'vine' }, { t: 152, kind: 'rock' }, { t: 150, kind: 'vine', hang: 30 },
    ] },
    { at: 5850, hint: 'Gott ruft: „Wo bist du?“ Und ihr versteckt euch immer tiefer.', source: '1. Mose 3,9–10', parts: [
      { t: 76, kind: 'rock' }, { t: 74, kind: 'vine', hang: 30 }, { t: 120, kind: 'bush' }, { t: 156, kind: 'vine' }, { t: 192, kind: 'thistle' },
    ] },
    { at: 8550, hint: 'Die Schlange muss jetzt auf dem Bauch kriechen! Spring über sie.', source: '1. Mose 3,14', parts: [
      { t: 76, kind: 'snake', roll: 1 }, { t: 112, kind: 'snake', roll: 4 }, { t: 148, kind: 'bush' }, { t: 184, kind: 'snake', roll: 2 },
    ] },
    { at: 11700, hint: 'Überall Dornen und Disteln! Hoch und kurz im Wechsel.', source: '1. Mose 3,18', parts: [
      { t: 76, kind: 'thistle' }, { t: 112, kind: 'thorns' }, { t: 146, kind: 'thistle' }, { t: 182, kind: 'thorns' },
    ] },
    { at: 14650, hint: 'Hinaus aus dem Garten! Unter den Dornenranken nicht springen.', source: '1. Mose 3,23', parts: [
      { t: 76, kind: 'thorns' }, { t: 112, kind: 'thornVine' }, { t: 147, kind: 'thorns' }, { t: 183, kind: 'rock' },
    ] },
    { at: 20700, hint: 'Die Arbeit auf dem Acker macht Mühe! Steine rollen dir entgegen.', source: '1. Mose 3,17', parts: [
      { t: 76, kind: 'roller', roll: 3 }, { t: 124, kind: 'thorns' }, { t: 172, kind: 'roller', roll: 4 },
    ] },
  ],
  obstacles: [
    ['rock', 'rock', 'vine'],
    ['rock', 'bush', 'thistle', 'vine'],
    ['bush', 'thistle', 'thorns', 'boulder', 'thornVine', 'roller'],
  ],
  extra: {
    at: [24300], title: 'Brot vom Acker', length: 9000, from: 27500, hero: 'adamFur', waiting: 'eveFur', item: 'grain', obstacles: ['thistle', 'thorns', 'rock'],
    sparks: [900, 2400, 3900, 5400, 6900, 8300],
    story: [
      { at: 0, text: 'Adam arbeitet auf dem Feld. Sammle Körner, damit es Brot gibt!', source: '1. Mose 3,18–19' },
      { at: 4500, text: 'Überall wachsen Dornen und Disteln. Die Arbeit ist mühsam.', source: '1. Mose 3,17–18' },
    ],
    done: { text: 'Mit viel Mühe gibt es Brot. Und Eva wird die Mutter aller Menschen.', source: '1. Mose 3,19–20' },
  },
}
