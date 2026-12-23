import assert from 'node:assert/strict'
import test from 'node:test'
import { abraham } from '../src/chapters/abraham.ts'
import { babel } from '../src/chapters/babel.ts'
import { creation } from '../src/chapters/creation.ts'
import { exodus } from '../src/chapters/exodus.ts'
import { gideon } from '../src/chapters/gideon.ts'
import { job } from '../src/chapters/job.ts'
import { esther } from '../src/chapters/esther.ts'
import { lostSon } from '../src/chapters/lostSon.ts'
import { fall } from '../src/chapters/fall.ts'
import { jacob } from '../src/chapters/jacob.ts'
import { joseph } from '../src/chapters/joseph.ts'
import { sinai } from '../src/chapters/sinai.ts'
import { jericho } from '../src/chapters/jericho.ts'
import { ruth } from '../src/chapters/ruth.ts'
import { david } from '../src/chapters/david.ts'
import { solomon } from '../src/chapters/solomon.ts'
import { elijah } from '../src/chapters/elijah.ts'
import { jonah } from '../src/chapters/jonah.ts'
import { daniel } from '../src/chapters/daniel.ts'
import { nehemiah } from '../src/chapters/nehemiah.ts'
import { nativity } from '../src/chapters/nativity.ts'
import { ministry } from '../src/chapters/ministry.ts'
import { jerusalem } from '../src/chapters/jerusalem.ts'
import { cross } from '../src/chapters/cross.ts'
import { easter } from '../src/chapters/easter.ts'
import { pentecost } from '../src/chapters/pentecost.ts'
import { paul } from '../src/chapters/paul.ts'
import { newCreation } from '../src/chapters/newCreation.ts'
import { noah } from '../src/chapters/noah.ts'
import { HERO_H, SLING_TARGET, STILL_FRAMES, aimY, stillStage, watch, gathered, current, gust, FIND_Y, FIND_SIZE, HANGING, HERO_X, MAX_SCORE, answer, deedOf, holdTarget, newGame, rescueQuestion, score, skips, step, velocity, type Input, type State } from '../src/game.ts'

const CHAPTERS = [creation, fall, noah, babel, abraham, jacob, joseph, exodus, sinai, jericho, ruth, david, solomon, elijah, jonah, daniel, nehemiah, nativity, ministry, jerusalem, easter, pentecost, paul, newCreation, job, gideon, esther, lostSon, { ...solomon, title: 'Salomo, unterer Weg', platforms: solomon.platforms!.filter(p => !p.over) }]
const WAIT: Input = { jump: false }

const copy = (s: State): State => ({
  ...s,
  obstacles: s.obstacles.map(o => ({ ...o })),
  pits: s.pits.map(p => ({ ...p })),
  steps: s.steps.map(p => ({ ...p })),
  sparks: s.sparks.map(k => ({ ...k })),
  found: [...s.found],
  laid: [...s.laid],
  fed: [...s.fed],
  trail: [],
})

/**
 * Sucht einen Weg, solange `open` gilt, ohne zu stolpern. Entscheidungen fallen nur alle `grid` Bilder,
 * damit nur Wege gelten, für die ein Mensch genug Zeit hat.
 */
const inTrick = (s: State) => s.trick >= 0
function solve(start: State, grid: number, offset: number, open = inTrick, good = (_: State) => true): boolean[] | null {
  const seen = new Set<string>()
  function search(s: State, plan: boolean[]): boolean[] | null {
    while (open(s)) {
      if (s.mode !== 'run' || s.stumbles > start.stumbles) return null
      if (!s.jumping && plan.length % grid === offset) {
        const key = [plan.length, s.y, s.found.filter(Boolean).length].join()
        if (seen.has(key)) return null
        seen.add(key)
        for (const hold of [3, 15]) {
          const next = copy(s)
          const jump: boolean[] = []
          do {
            jump.push(jump.length < hold)
            step(next, { jump: jump.at(-1)! })
          } while (next.jumping && next.mode === 'run' && open(next))
          const found = next.mode === 'run' && search(next, [...plan, ...jump])
          if (found) return found
        }
      }
      step(s, WAIT)
      plan.push(false)
    }
    return good(s) ? plan : null
  }
  return search(copy(start), [])
}

/** Benachbarte Ebenen als zusammenhängende Strecken. */
function climbs(chapter: State['chapter']) {
  const zones: { from: number; to: number }[] = []
  for (const { at, w } of chapter.platforms ?? []) {
    const last = zones.at(-1)
    if (last && at - 400 < last.to) last.to = at + w + 150
    else zones.push({ from: at - 330, to: at + w + 150 })
  }
  return zones
}

/** Spielt mit fester Regel: Fundstücke und Funken anspringen, Hindernisse überspringen, unter Hohem durchlaufen. */
function createPlayer() {
  let plan: boolean[] = []
  return (s: State): Input => {
    if (s.mode === 'sling') return { jump: Math.abs(aimY(s) - SLING_TARGET) < 4 }
    if (s.mode === 'still') return WAIT
    if (s.mode === 'serve') return { jump: s.chapter.serve!.guests.some((at, i) => !s.fed[i] && Math.abs(at - s.dist) < 10) }
    if (s.mode === 'deed') {
      const deed = deedOf(s)
      if (deed.kind === 'catch') return { jump: s.queue.some(({ item, at }) => !skips(deed, item) && Math.abs(at - s.modeFrame) < 5) && s.frame % 2 === 0 }
      if (deed.kind === 'hold') return { jump: s.level + s.drift * 10 < holdTarget(s) }
      return { jump: deed.kind === 'guard' && (watch(s).state === 'awake' || watch(s).left < 10) || s.frame % 12 < 6 }
    }
    if (s.mode === 'sneak') return { jump: watch(s).state === 'awake' || watch(s).left < 3 }
    if (s.mode !== 'run') return { jump: s.frame % 2 === 0 }
    if (s.trick >= 0 && !plan.length) plan = solve(s, 1, 0) ?? assert.fail(`Stelle ${s.trick} ist nicht zu schaffen`)
    const climb = !plan.length && !s.jumping && s.trick < 0 && climbs(s.chapter).find(z => s.dist > z.from && s.dist < z.to - 300)
    if (climb && !s.found[s.chapter.finds.findIndex(f => f.at > climb.from && f.at < climb.to)]) {
      const reached = (e: State) => s.chapter.finds.every((f, i) => f.at > climb.to || f.at < climb.from || e.found[i])
      plan = solve(s, 4, 0, e => e.dist < climb.to || e.jumping, reached) ?? assert.fail(`Fundstück auf den Ebenen ab ${climb.from} ist nicht erreichbar`)
    }
    if (plan.length) return { jump: plan.shift()! }
    const front = s.x + 31
    if (s.detour?.verse) return { jump: !!s.sign?.up && HERO_X + s.sign.at - s.dist - s.x < 28 + velocity(s) * 14 }
    const door = s.chapter.extra && s.chapter.extra.at.length > 1 && !s.extra && s.chapter.extra.at.find(at => HERO_X + at + FIND_SIZE - s.dist > s.x)
    if (door && HERO_X + door - s.dist - front < velocity(s) * 11) return { jump: true }
    const fork = s.chapter.forks?.find(f => s.dist > f.at - 200 && s.dist < f.at + 480)
    if (fork) return { jump: fork.up && s.y === 92 && s.dist > fork.at - 90 && s.dist < fork.at }
    const find = s.chapter.finds.find((f, i) => !s.found[i] && HERO_X + f.at + FIND_SIZE - s.dist > s.x)
    if (find && HERO_X + find.at - s.dist - front < velocity(s) * 9) return { jump: true }
    const spark = s.sparks.find(k => !k.got && HERO_X + k.at + 8 - s.dist > s.x)
    const full = s.chapter.ration && s.sparks.filter(k => k.got).length >= s.chapter.ration.enough
    if (spark && (full || !s.chapter.ration) && HERO_X + spark.at - s.dist - front < (s.chapter.words ? velocity(s) * 11 : full ? velocity(s) * 4 : 0)) return { jump: !s.jumping || full || !!s.chapter.words }
    const next = s.obstacles.find(o => o.x + o.w > s.x + 6 && !HANGING.includes(o.kind) && o.hop !== 1 && (o.hop === 0 || o.y + o.h > 90))
    if (!next || next.x - front >= (velocity(s) * (1 + (next.roll ?? 0) / s.speed) + gust(s)) * (s.detour?.partner ? 15 : 11)) return WAIT
    // Durch ein Tor geht es nur mit einem kurzen Tippen.
    const gate = s.obstacles.some(o => HANGING.includes(o.kind) && o.h === 30 && Math.abs(o.x - next.x) < 20)
    return { jump: !gate || !s.jumping }
  }
}

/** Nach dem Tippen am Ziel folgt manchmal noch das Extra. */
const over = (s: State) => s.mode === 'end' && (s.extra !== null || s.chapter.extra!.at[0] !== s.dist)

for (const chapter of CHAPTERS) {
  test(`${chapter.title}: jeder Zufallsverlauf ist mit voller Punktzahl zu schaffen`, () => {
    for (let seed = 1; seed <= 200; seed++) {
      const s = newGame(chapter, seed)
      const player = createPlayer()
      for (let i = 0; i < 16000 && !over(s); i++) {
        step(s, player(current(s)))
        if (s.mode === 'quiz') answer(s, chapter.questions[s.question].right)
      }
      assert.equal(s.mode, 'end', `Verlauf ${seed} endet bei ${s.dist}`)
      assert.equal(s.stumbles, 0, `Verlauf ${seed} erzwingt ein Stolpern`)
      const { extra } = s
      assert.ok(extra, 'Das Extra kommt immer')
      assert.equal(extra.stumbles, 0, `Verlauf ${seed} erzwingt ein Stolpern im Extra`)
      assert.ok(extra.found.every(Boolean) && extra.sparks.every(k => k.got), `Verlauf ${seed}: im Extra fehlt ${extra.sparks.filter(k => !k.got).map(k => k.at)}`)
      assert.equal(score(s), MAX_SCORE, `Verlauf ${seed}: ${s.found} ${s.sparks.filter(k => !k.got).map(k => k.at)}`)
    }
  })

  test(`${chapter.title}: knifflige Stellen sind schwer, aber machbar`, () => {
    const s = newGame(chapter, 1)
    const player = createPlayer()
    const reached: number[] = []
    const detours: number[] = []
    while (!over(s)) {
      const before = current(s).trick
      step(s, player(current(s)))
      if (s.mode === 'quiz') answer(s, chapter.questions[s.question].right)
      const run = current(s)
      if (run.trick < 0 || run.trick === before) continue
      ;(run.detour ? detours : reached).push(run.trick)
      const where = `${run.detour?.title ?? ''} Stelle ${run.trick}`
      for (let offset = 0; offset < 5; offset++) assert.ok(solve(run, 5, offset), `${where}: zu enges Zeitfenster`)
      const idle = copy(run)
      while (idle.trick >= 0 && idle.mode === 'run') step(idle, WAIT)
      assert.equal(idle.mode, 'retry', `${where}: geht auch ohne Springen`)
    }
    assert.deepEqual(detours, (chapter.extra!.tricks ?? []).map((_, i) => i))
    assert.deepEqual(reached, chapter.tricks.map((_, i) => i))
  })
}

test('wer an einer kniffligen Stelle scheitert, beginnt genau dort neu', () => {
  const s = newGame({ ...exodus, obstacles: undefined })
  while (s.mode === 'title') {
    step(s, { jump: true })
    step(s, WAIT)
  }
  while (s.mode !== 'retry') step(s, WAIT)
  const { dist, trick } = s.checkpoint
  assert.equal(trick, 0)
  while (s.mode === 'retry') step(s, WAIT)
  assert.equal(s.dist, dist)
  assert.equal(s.trick, 0)
  assert.ok(s.obstacles.length > 0)
})

test('vor Jericho wird es von Tag zu Tag dichter', () => {
  /** Mittlerer Abstand nach einem Hindernis, das an dieser Stelle erscheint. */
  const spread = (dist: number) => {
    let sum = 0
    for (let seed = 1; seed <= 50; seed++) {
      const s = newGame({ ...jericho, tricks: [], finds: [] }, seed)
      Object.assign(s, { mode: 'run', dist })
      step(s, WAIT)
      sum += s.obstacles[0].gap
    }
    return sum / 50
  }
  // Der siebte Tag beginnt mit einer Frage, danach ist erst einmal Ruhe.
  const gaps = jericho.rounds!.map(at => spread(at + (jericho.sections.some(({ end }) => end === at) ? 400 : 10)))
  assert.ok(gaps.every((gap, i) => !i || gap < gaps[i - 1]), gaps.join())
})

test('auf Ruts Feld geht es im Kreis, bis genug Ähren gesammelt sind', () => {
  const start = () => {
    const s = newGame({ ...ruth, tricks: [], deeds: undefined, obstacles: undefined, extra: undefined })
    return Object.assign(s, { mode: 'run', dist: ruth.loop!.from })
  }
  const { from, to, need, laps } = ruth.loop!
  const s = start()
  s.sparks.forEach(k => { k.got = true })
  s.dist = to - 1
  step(s, WAIT)
  assert.ok(s.dist < from + 10)
  assert.equal(gathered(s), 10)
  assert.ok(s.sparks.every(k => !k.got))
  s.gathered = need
  s.dist = to - 1
  step(s, WAIT)
  assert.ok(s.dist >= to)

  // Auch wer gar nichts sammelt, kommt irgendwann weiter.
  const idle = start()
  while (idle.mode === 'run') step(idle, WAIT)
  assert.equal(idle.mode, 'quiz')
  assert.equal(idle.laps, laps)
})

test('David trifft Goliat nur im richtigen Moment', () => {
  const s = Object.assign(newGame({ ...david, tricks: [], obstacles: undefined }), { mode: 'run', dist: david.sling!.at - 1 })
  step(s, WAIT)
  assert.equal(s.mode, 'sling')
  // Ohne Tippen geschieht nichts.
  for (let i = 0; i < 500; i++) step(s, WAIT)
  assert.equal(s.mode, 'sling')
  while (Math.abs(aimY(s) - SLING_TARGET) < 40) step(s, WAIT)
  step(s, { jump: true })
  while (s.thrown) step(s, WAIT)
  assert.deepEqual([s.mode, s.misses, s.stumbles], ['sling', 1, 1])
  while (s.modeFrame < 40 || Math.abs(aimY(s) - SLING_TARGET) > 4) step(s, WAIT)
  step(s, { jump: true })
  while (s.mode === 'sling') step(s, WAIT)
  assert.deepEqual([s.mode, s.hit, s.stumbles], ['run', true, 1])
})

test('Salomos Weg teilt sich, und beide Wege führen zum Mantel', () => {
  const fork = { ...solomon, tricks: [], obstacles: undefined }
  const road = solomon.platforms!.find(p => p.over)!
  for (const upper of [true, false]) {
    const y = upper ? road.y - HERO_H : 140 - HERO_H
    const s = Object.assign(newGame(fork), { mode: 'run', dist: 19200, y, base: y })
    let lowest = Infinity
    while (s.dist < 19600) {
      step(s, { jump: s.dist > 19260 && s.dist < 19500 })
      if (!s.jumping) lowest = Math.min(lowest, s.y)
    }
    assert.ok(s.found[4], upper ? 'oben' : 'unten')
    // Ein Sprung von unten reicht nicht auf die hohe Straße.
    assert.equal(lowest, y)
  }
})

test('Elia hört Gott nur, wer stillhält', () => {
  const still = () => {
    const s = Object.assign(newGame({ ...elijah, tricks: [], obstacles: undefined }), { mode: 'run', dist: elijah.still!.at - 1 })
    step(s, WAIT)
    assert.equal(s.mode, 'still')
    return s
  }
  const quiet = still()
  while (quiet.mode === 'still') step(quiet, WAIT)
  assert.deepEqual([quiet.mode, quiet.stumbles], ['run', 0])

  // Ein Tippen wirft an den Anfang des laufenden Abschnitts zurück.
  const once = still()
  while (stillStage(once) < 2 || once.modeFrame % 100 !== 0) step(once, WAIT)
  step(once, { jump: true })
  assert.deepEqual([stillStage(once), once.modeFrame % STILL_FRAMES, once.stumbles], [2, 0, 1])

  // Wer immer weiter tippt, kommt trotzdem irgendwann durch.
  const restless = still()
  for (let i = 0; i < 3000 && restless.mode === 'still'; i++) step(restless, { jump: i % 20 === 0 })
  assert.deepEqual([restless.mode, restless.stumbles], ['run', 3])
})

test('Ahabs Wagen verschwindet nach dem Wettlauf', () => {
  const s = Object.assign(newGame({ ...elijah, tricks: [], obstacles: undefined }), { mode: 'run', dist: elijah.chase!.from[0] - 1 })
  step(s, WAIT)
  assert.equal(s.chased, true)
  while (s.dist < elijah.chase!.until + 1810) step(s, WAIT)
  assert.deepEqual([s.chased, s.lead], [false, 100])
})

test('während Jona umkehrt, ist der Weg frei', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const s = Object.assign(newGame({ ...jonah, tricks: [] }, seed), { mode: 'run', dist: jonah.leftUntil! - 1500 })
    while (s.dist < jonah.leftUntil! + 350) {
      step(s, WAIT)
      if (s.dist > jonah.leftUntil!) assert.ok(s.obstacles.every(o => o.x < s.x || o.x > s.x + 100), `Verlauf ${seed}`)
    }
  }
})

test('Daniel kommt an den Löwen vorbei, wenn er rechtzeitig stehen bleibt', () => {
  const sneak = (input: (s: State) => boolean) => {
    const s = Object.assign(newGame({ ...daniel, tricks: [], obstacles: undefined }), { mode: 'run', dist: daniel.sneak!.from - 1 })
    step(s, WAIT)
    assert.equal(s.mode, 'sneak')
    for (let i = 0; i < 3000 && s.mode === 'sneak'; i++) step(s, { jump: input(s) })
    return [s.mode, s.stumbles]
  }
  assert.deepEqual(sneak(s => watch(s).state !== 'sleep'), ['run', 0])
  assert.deepEqual(sneak(() => false), ['run', 3])
  assert.deepEqual(sneak(() => true), ['sneak', 0])
})

test('Steine schließen die Lücke, was fehlt, muss man überspringen', () => {
  const at = nehemiah.gaps![0]
  const cross = (stones: number, jumpAt: (s: State) => boolean) => {
    const s = Object.assign(newGame({ ...nehemiah, tricks: [], obstacles: undefined, sparks: [] }), { mode: 'run', dist: at - 460, stones })
    while (s.mode === 'run' && s.dist < at + 400) step(s, { jump: jumpAt(s) })
    return { mode: s.mode, laid: s.laid[0], left: s.stones, s }
  }
  const atEdge = (s: State) => s.pits.some(p => p.x - s.x < 60 && p.x + p.w > s.x)
  const full = cross(7, () => false)
  assert.deepEqual([full.mode, full.laid, full.left], ['run', 5, 2])
  assert.equal(cross(4, () => false).mode, 'retry')
  // Auch ohne Steine hilft jemand so weit, dass ein Sprung reicht.
  const none = cross(0, atEdge)
  assert.deepEqual([none.mode, none.laid], ['run', 2])
  // Wer hineinfällt, beginnt vor der Lücke, und die gelegten Steine bleiben.
  const { s } = cross(3, () => false)
  while (s.mode !== 'run') step(s, WAIT)
  assert.ok(s.dist < at - 400)
  while (s.mode === 'run' && s.dist < at + 400) step(s, { jump: atEdge(s) })
  assert.deepEqual([s.mode, s.laid[0]], ['run', 3])
})

test('an jeder Gabelung ist nur der Weg mit dem Licht frei', () => {
  for (const { at, up } of nativity.forks!) for (const upper of [true, false]) {
    const s = Object.assign(newGame({ ...nativity, tricks: [], obstacles: undefined }), { mode: 'run', dist: at - 470, speed: 6 + at / 6000 })
    while (s.dist < at + 700) step(s, { jump: upper && s.dist > at - 90 && s.dist < at })
    assert.equal(s.stumbles, upper === up ? 0 : 1, `Gabelung ${at}, ${upper ? 'oben' : 'unten'}`)
  }
})

/** Steht im Schlüsselmoment `index` und spielt ihn mit dieser Regel. */
function playDeed(chapter: State['chapter'], index: number, rule: (s: State) => boolean, limit = 6000) {
  const s = newGame({ ...chapter, tricks: [], obstacles: undefined, extra: undefined, sections: [{ name: '', end: 99999 }] })
  Object.assign(s, { mode: 'run', dist: chapter.deeds![index].at - 1 })
  step(s, WAIT)
  assert.equal(s.mode, 'deed')
  let frames = 0
  for (; s.mode === 'deed' && frames < limit; frames++) step(s, { jump: rule(s) })
  return { s, frames }
}

test('jeder Schlüsselmoment ist ohne Fehler zu schaffen, aber nicht durch Nichtstun oder blindes Tippen', () => {
  for (const chapter of CHAPTERS) for (const [i, { kind }] of (chapter.deeds ?? []).entries()) {
    const where = `${chapter.title} ${i}`
    const player = createPlayer()
    const good = playDeed(chapter, i, s => player(s).jump)
    assert.deepEqual([good.s.mode, good.s.stumbles], ['run', 0], where)
    assert.ok(good.frames < 1500, `${where} dauert ${good.frames} Bilder`)
    const idle = playDeed(chapter, i, () => false)
    if (kind === 'pull') assert.equal(idle.s.mode, 'deed', where)
    else assert.equal(idle.s.stumbles, 3, `${where}: höchstens drei Fehler zählen`)
    if (kind !== 'guard' && kind !== 'pull') assert.equal(idle.s.mode, 'run', `${where}: niemand bleibt stecken`)
    if (kind !== 'pull') assert.ok(playDeed(chapter, i, s => s.frame % 8 < 4).s.stumbles > 0, `${where}: blindes Tippen reicht`)
  }
})

test('erst hebt Mose den Stab, dann teilt sich das Meer', () => {
  const s = Object.assign(newGame({ ...exodus, tricks: [], obstacles: undefined }), { mode: 'run', dist: 16999 })
  const player = createPlayer()
  while (s.mode === 'run') step(s, WAIT)
  while (s.mode === 'quiz') { step(s, WAIT); answer(s, exodus.questions[1].right) }
  assert.equal(s.mode, 'deed')
  while (s.mode === 'deed') step(s, player(s))
  assert.equal(s.mode, 'parting')
  while (s.mode === 'parting') step(s, WAIT)
  assert.ok(s.seaOpen)
})

test('Brot bekommt, vor wem man im richtigen Moment tippt', () => {
  const serve = (input: (s: State) => boolean) => {
    const s = Object.assign(newGame({ ...ministry, tricks: [], obstacles: undefined }), { mode: 'run', dist: ministry.serve!.from - 1 })
    step(s, WAIT)
    assert.equal(s.mode, 'serve')
    while (s.mode === 'serve') step(s, { jump: input(s) })
    return s
  }
  const good = serve(s => ministry.serve!.guests.some((at, i) => !s.fed[i] && Math.abs(at - s.dist) < 10))
  assert.deepEqual([good.stumbles, good.fed.every(f => f === 1)], [0, true])
  const idle = serve(() => false)
  assert.deepEqual([idle.stumbles, idle.fed.every(f => f === 2)], [3, true])
  // Wildes Tippen trifft nicht jeden.
  assert.ok(serve(s => s.frame % 2 === 0).fed.includes(2))
})

test('nach einer Frage ist der Weg erst einmal frei', () => {
  const s = Object.assign(newGame(ministry), { mode: 'run', dist: 16999, speed: 8 })
  while (s.mode === 'run') step(s, WAIT)
  while (s.mode === 'quiz') answer(s, s.modeFrame++ < 30 ? 0 : 1)
  while (s.dist < 17300) step(s, WAIT)
  assert.deepEqual(s.obstacles, [])
})

test('in Jerusalem wird der Lauf immer langsamer', () => {
  const s = Object.assign(newGame({ ...jerusalem, tricks: [], obstacles: undefined, forks: undefined }), { mode: 'run' })
  assert.equal(s.speed, 8)
  let last = s.speed
  while (s.mode !== 'end') {
    step(s, WAIT)
    if (s.mode === 'quiz') answer(s, jerusalem.questions[s.question].right)
    // An einer Frage rückt die Figur auf die Linie zurück, das darf ein Hauch sein.
    assert.ok(s.speed <= last + 0.01)
    last = s.speed
  }
  assert.equal(s.speed, 3)
})

test('zum Kreuz wird nur gegangen: kein Sprung, keine Punkte, kein Scheitern', () => {
  const s = newGame(cross)
  while (s.mode === 'title') step(s, { jump: s.frame % 2 === 0 })
  for (let i = 0; i < 60; i++) step(s, WAIT)
  const { dist } = s
  for (let i = 0; i < 60; i++) step(s, WAIT)
  assert.equal(s.dist, dist, 'wer loslässt, bleibt stehen')
  for (let i = 0; i < 5000 && s.mode === 'run'; i++) {
    step(s, { jump: i % 60 < 40 })
    assert.equal(s.y, 92)
  }
  assert.deepEqual([s.mode, s.stumbles, score(s)], ['end', 0, 0])
  for (let i = 0; i < 400; i++) step(s, { jump: i % 2 === 0 })
  assert.equal(s.page, cross.treasure.length + 1)
})

test('Petrus zieht davon, wenn man stolpert, aber am Grab ist Johannes zuerst', () => {
  const at = (stumble: boolean) => {
    const s = Object.assign(newGame({ ...easter, tricks: [], obstacles: undefined }), { mode: 'run', dist: 9000 })
    if (stumble) s.hurt = 75
    while (s.dist < 11000) step(s, WAIT)
    const middle = s.rival
    while (s.mode === 'run') step(s, WAIT)
    return [middle, s.rival]
  }
  const [clean, first] = at(false)
  const [behind, still] = at(true)
  assert.ok(behind > clean + 80, `${behind} ${clean}`)
  assert.ok(first < -90 && still < -90)
})

test('an Pfingsten wird jedes Wort lesbar, in das man springt', () => {
  const s = Object.assign(newGame({ ...pentecost, tricks: [], obstacles: undefined, finds: [] }), { mode: 'run', dist: 8700 })
  const [first, second] = pentecost.words!
  while (s.dist < second.at + 100) step(s, { jump: s.dist > first.at - 120 && s.dist < first.at })
  assert.deepEqual(s.sparks.slice(0, 2).map(k => k.got), [true, false])
})

/** Stolpert, bis alle Herzen weg sind und die Frage kommt. */
function loseHearts() {
  const s = Object.assign(newGame({ ...fall, tricks: [], obstacles: undefined }), { mode: 'run', dist: 5000 })
  step(s, WAIT)
  assert.equal(s.checkpoint.dist, s.dist, 'der Weg ist frei, also liegt hier ein Kontrollpunkt')
  for (let i = 0; i < 3; i++) {
    assert.deepEqual([s.mode, s.hearts], ['run', 3 - i])
    s.hurt = 0
    s.obstacles.push({ kind: 'rock', x: s.x + 10, y: 114, w: 36, h: 26, gap: 0 })
    step(s, WAIT)
  }
  while (s.mode === 'retry') step(s, WAIT)
  assert.deepEqual([s.mode, s.hearts], ['rescue', 0])
  for (let i = 0; i < 40; i++) step(s, { jump: i % 2 === 0 })
  assert.equal(s.mode, 'rescue', 'Tippen allein hilft nicht')
  return s
}

test('sind alle Herzen weg, geht es mit der richtigen Antwort am Kontrollpunkt weiter', () => {
  const s = loseHearts()
  const { dist } = s.checkpoint
  answer(s, rescueQuestion(s).right)
  assert.deepEqual([s.mode, s.dist, s.hearts, s.asked], ['run', dist, 3, 1])
})

test('mit der falschen Antwort beginnt das Level von vorn', () => {
  const s = loseHearts()
  const { right } = rescueQuestion(s)
  answer(s, 1 - right)
  answer(s, right)
  assert.equal(s.mode, 'rescue', 'eine zweite Antwort zählt nicht')
  for (let i = 0; i < 60 && s.mode === 'rescue'; i++) step(s, { jump: i % 2 === 0 })
  assert.deepEqual([s.mode, s.dist, s.hearts, s.stumbles, s.asked], ['run', 0, 3, 0, 1])
})

test('auch an einer kniffligen Stelle kostet jeder Fehler ein Herz, im Extra nicht', () => {
  const s = Object.assign(newGame({ ...fall, obstacles: undefined }), { mode: 'run', dist: fall.tricks[0].at - 1 })
  while (s.mode !== 'rescue') step(s, WAIT)
  assert.equal(s.stumbles, 3)
  const extra = enter({ ...noah, extra: { ...noah.extra! } }).extra!
  for (let i = 0; i < 1500; i++) step(extra, WAIT)
  assert.ok(extra.stumbles > 2)
  assert.equal(extra.hearts, 3)
})

test('jede knifflige Stelle nennt ihre Bibelstelle, und jedes Level hat Fragen für leere Herzen', () => {
  for (const { title, tricks, rescue } of CHAPTERS) {
    assert.ok(tricks.every(t => t.source), title)
    assert.equal(rescue?.length ?? 0, tricks.length ? 3 : 0, title)
  }
})

test('in der neuen Schöpfung gibt es keine Hindernisse', () => {
  const s = Object.assign(newGame(newCreation), { mode: 'run' })
  while (s.mode !== 'end') {
    step(s, WAIT)
    if (s.mode === 'quiz') answer(s, newCreation.questions[s.question].right)
    assert.equal(s.obstacles.length + s.pits.length + s.stumbles, 0)
  }
})

test('zu viel Manna macht langsam und kostet Punkte', () => {
  const s = newGame({ ...sinai, tricks: [], obstacles: undefined })
  s.mode = 'run'
  const { enough } = sinai.ration!
  while (s.sparks.filter(k => k.got).length < enough) step(s, WAIT)
  assert.equal(score(s), 100)
  while (s.noteFrames) step(s, WAIT)
  while (s.sparks.filter(k => k.got).length === enough) step(s, WAIT)
  assert.equal(score(s), 80)
  assert.ok(velocity(s) < s.speed)
})

test('die Streitwagen holen ein, wer oft stolpert', () => {
  const s = newGame({ ...exodus, tricks: [] })
  s.mode = 'run'
  s.dist = exodus.chase!.from[0] - 1
  while (s.mode === 'run') step(s, WAIT)
  assert.equal(s.mode, 'caught')
})

/** Läuft bis ins Extra, ohne sich um den Rest zu kümmern. */
function enter(chapter: State['chapter'], jumpAtDoor = true) {
  const at = chapter.extra!.at
  const s = newGame({ ...chapter, tricks: [], obstacles: undefined })
  Object.assign(s, { mode: 'run', dist: at[0] - 300 })
  while (s.mode === 'run') step(s, { jump: jumpAtDoor && at.length > 1 && s.dist > at[0] - 80 })
  while (s.mode === 'end' && at[0] === s.dist) step(s, { jump: s.frame % 2 === 0 })
  return s
}

test('beim Vers kommt ein falsches Wort noch einmal, danach hilft das Spiel', () => {
  const s = enter(david)
  const wrong = () => {
    const { word, tries } = s.extra!
    while (s.extra!.word === word && s.extra!.tries === tries) step(s, { jump: !!s.extra!.sign && !s.extra!.sign.up && HERO_X + s.extra!.sign.at - s.extra!.dist - s.extra!.x < 105 })
  }
  wrong()
  assert.equal(s.extra!.word, 0)
  wrong()
  assert.equal(s.extra!.word, 1)
})

test('wer die geheimen Türen verpasst, kommt trotzdem ans Ziel', () => {
  const s = enter(sinai, false)
  assert.equal(s.mode, 'end')
  assert.equal(s.extra, null)
})

test('nach dem Extra geht der Lauf an derselben Stelle weiter, am Ziel öffnet sich die Truhe', () => {
  for (const [chapter, mode] of [[fall, 'run'], [nativity, 'end']] as const) {
    const s = enter({ ...chapter, extra: { ...chapter.extra!, obstacles: undefined, tricks: [] } })
    const { dist, stumbles } = s
    while (s.mode === 'extra') step(s, WAIT)
    assert.equal(s.mode, mode)
    assert.equal(s.dist, dist)
    assert.equal(s.stumbles, stumbles)
    assert.equal(s.page, mode === 'end' ? 1 : 0)
  }
})

test('auch der Begleiter darf nicht hängen bleiben', () => {
  const s = enter({ ...noah, extra: { ...noah.extra!, obstacles: undefined } })
  while (s.extra!.dist < 500) step(s, WAIT)
  s.extra!.obstacles.push({ kind: 'rock', x: 100, y: 114, w: 36, h: 26, gap: 0 })
  step(s, WAIT)
  assert.equal(s.extra!.stumbles, 1)
  assert.equal(s.stumbles, 0)
})
