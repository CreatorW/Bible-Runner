export type Line = { who: 'Mose' | 'Frau' | null; text: string; source: string }

/** Einstieg vor dem Lauf. Die Gespräche sind frei erzählt, die Stelle nennt den Hintergrund. */
export const INTRO: Line[] = [
  { who: null, text: 'Ägypten, vor langer Zeit. Das Volk Israel muss für den Pharao als Sklaven schuften und Ziegel machen.', source: '2. Mose 1,13–14' },
  { who: 'Mose', text: 'Wacht auf! Der Pharao lässt uns endlich gehen. Wir brechen noch heute Nacht auf!', source: '2. Mose 12,31' },
  { who: 'Frau', text: 'Aber wohin gehen wir, Mose?', source: '' },
  { who: 'Mose', text: 'In das gute Land, das Gott uns versprochen hat. Er zeigt uns den Weg.', source: '2. Mose 3,8 und 13,21' },
  { who: null, text: 'Deine Aufgabe: Bring das Volk sicher durch die Wüste und durch das Meer, bevor der Pharao es sich anders überlegt!', source: '2. Mose 14,5' },
]
