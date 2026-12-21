import assert from 'node:assert/strict'
import test from 'node:test'
import { INTRO } from '../src/story.ts'
import { END, GROUND, newGame, step, type Input, type State } from '../src/game.ts'

/** Spielt mit fester Regel: hohe Flieger ducken, alles andere überspringen. */
function player(s: State): Input {
  if (s.mode !== 'run') return { jump: s.frame % 2 === 0, duck: false }
  const next = s.obstacles.find(o => o.x + o.w > s.x + 6)
  if (!next) return { jump: false, duck: false }
  const high = next.y + next.h < GROUND - 26
  const distance = next.x - (s.x + 31)
  if (high) return { jump: false, duck: distance < 40 }
  return { jump: distance < s.speed * 11, duck: false }
}

test('jeder Zufallsverlauf ist ohne Stolpern zu schaffen', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const s = newGame(seed)
    for (let i = 0; i < 8000 && s.mode !== 'end'; i++) step(s, player(s))
    assert.equal(s.mode, 'end', `Verlauf ${seed} endet bei ${s.dist}`)
    assert.equal(s.stumbles, 0, `Verlauf ${seed} erzwingt ein Stolpern`)
  }
})

test('wer nichts tut, wird eingeholt und startet am Kontrollpunkt neu', () => {
  const s = newGame(1)
  for (let i = 0; i < INTRO.length; i++) {
    assert.equal(s.mode, 'title')
    step(s, { jump: true, duck: false })
    step(s, { jump: false, duck: false })
  }
  assert.equal(s.mode, 'run')
  while (s.mode !== 'caught') step(s, { jump: false, duck: false })
  assert.ok(s.checkpoint.dist > 0 && s.dist > s.checkpoint.dist)
  while (s.mode === 'caught') step(s, { jump: false, duck: false })
  assert.equal(s.dist, s.checkpoint.dist)
  assert.equal(s.lead, 100)
  assert.ok(s.dist < END)
})
