import assert from 'node:assert/strict'
import test from 'node:test'
import { FINDS, INTRO, QUESTIONS } from '../src/story.ts'
import { END, FIND_SIZE, GROUND, HERO_X, MAX_SCORE, answer, newGame, score, step, velocity, type Input, type State } from '../src/game.ts'

const NOTHING: Input = { jump: false, duck: false }

/** Spielt mit fester Regel: hohe Flieger ducken, Fundstücke anspringen, alles andere überspringen. */
function player(s: State): Input {
  if (s.mode !== 'run') return { jump: s.frame % 2 === 0, duck: false }
  const front = s.x + 31
  const find = FINDS.find((f, i) => !s.found[i] && HERO_X + f.at + FIND_SIZE - s.dist > s.x)
  if (find && HERO_X + find.at - s.dist - front < velocity(s) * 11) return { jump: true, duck: false }
  const next = s.obstacles.find(o => o.x + o.w > s.x + 6)
  if (!next) return NOTHING
  const high = next.y + next.h < GROUND - 26
  if (high) return { jump: false, duck: next.x - front < 40 }
  return { jump: next.x - front < velocity(s) * 11, duck: false }
}

test('jeder Zufallsverlauf ist mit voller Punktzahl zu schaffen', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = newGame(seed)
    for (let i = 0; i < 9000 && s.mode !== 'end'; i++) {
      step(s, player(s))
      if (s.mode === 'quiz') answer(s, QUESTIONS[s.question].right)
    }
    assert.equal(s.mode, 'end', `Verlauf ${seed} endet bei ${s.dist}`)
    assert.equal(s.stumbles, 0, `Verlauf ${seed} erzwingt ein Stolpern`)
    assert.equal(score(s), MAX_SCORE, `Verlauf ${seed}: ${s.found}`)
  }
})

test('wer nichts tut, wird eingeholt und startet am Kontrollpunkt neu', () => {
  const s = newGame(1)
  while (s.mode === 'title') {
    step(s, { jump: true, duck: false })
    step(s, NOTHING)
  }
  assert.equal(s.line, INTRO.length - 1)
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
