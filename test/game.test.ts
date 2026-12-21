import assert from 'node:assert/strict'
import test from 'node:test'
import { creation } from '../src/chapters/creation.ts'
import { END, exodus } from '../src/chapters/exodus.ts'
import { fall } from '../src/chapters/fall.ts'
import { FIND_SIZE, GROUND, HERO_X, MAX_SCORE, answer, newGame, score, step, velocity, type Input, type State } from '../src/game.ts'

const NOTHING: Input = { jump: false, duck: false }

/** Spielt mit fester Regel: hohe Flieger ducken, Fundstücke anspringen, alles andere überspringen. */
function player(s: State): Input {
  if (s.mode !== 'run') return { jump: s.frame % 2 === 0, duck: false }
  const front = s.x + 31
  const find = s.chapter.finds.find((f, i) => !s.found[i] && HERO_X + f.at + FIND_SIZE - s.dist > s.x)
  if (find && HERO_X + find.at - s.dist - front < velocity(s) * 11) return { jump: true, duck: false }
  const spark = s.sparks.find(k => !k.got && HERO_X + k.at + 8 - s.dist > s.x)
  if (spark && HERO_X + spark.at - s.dist - front < 0) return { jump: true, duck: false }
  const next = s.obstacles.find(o => o.x + o.w > s.x + 6)
  if (!next) return NOTHING
  const high = next.y + next.h < GROUND - 26
  if (high) return { jump: false, duck: next.x - front < 40 }
  return { jump: next.x - front < velocity(s) * 11, duck: false }
}

for (const chapter of [creation, fall, exodus]) test(`${chapter.title}: jeder Zufallsverlauf ist mit voller Punktzahl zu schaffen`, () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = newGame(chapter, seed)
    for (let i = 0; i < 9000 && s.mode !== 'end'; i++) {
      step(s, player(s))
      if (s.mode === 'quiz') answer(s, chapter.questions[s.question].right)
    }
    assert.equal(s.mode, 'end', `Verlauf ${seed} endet bei ${s.dist}`)
    assert.equal(s.stumbles, 0, `Verlauf ${seed} erzwingt ein Stolpern`)
    assert.equal(score(s), MAX_SCORE, `Verlauf ${seed}: ${s.found} ${s.sparks.filter(k => !k.got).map(k => k.at)}`)
  }
})

test('wer nichts tut, wird eingeholt und startet am Kontrollpunkt neu', () => {
  const s = newGame(exodus)
  while (s.mode === 'title') {
    step(s, { jump: true, duck: false })
    step(s, NOTHING)
  }
  assert.equal(s.line, exodus.intro.length - 1)
  while (s.mode !== 'quiz') step(s, NOTHING)
  for (let i = 0; i < 30; i++) step(s, NOTHING)

  // Falsche Antwort: Frage bleibt stehen, die zweite Antwort gibt keine Punkte mehr.
  answer(s, 0)
  assert.equal(s.mode, 'quiz')
  answer(s, 1)
  assert.equal(s.mode, 'run')
  assert.equal(s.solved, 0)

  while (s.mode !== 'caught') step(s, NOTHING)
  assert.ok(s.checkpoint.dist > 0 && s.dist > s.checkpoint.dist)
  while (s.mode === 'caught') step(s, NOTHING)
  assert.equal(s.dist, s.checkpoint.dist)
  assert.equal(s.lead, 100)
  assert.ok(s.dist < END)
})

test('die Schöpfung kann man nicht verlieren', () => {
  const s = newGame(creation)
  while (s.mode !== 'end') {
    step(s, { jump: s.mode === 'title' && s.frame % 2 === 0, duck: false })
    if (s.mode === 'quiz') answer(s, creation.questions[s.question].right)
  }
  assert.equal(s.stumbles, 0)
  assert.ok(s.frame < 90 * 60, `dauert ${s.frame / 60} Sekunden`)
})
