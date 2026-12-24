import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isOpen, load, passed, store } from '../src/save.ts'

function storage(value: string | null) {
  const localStorage = { getItem: () => value, setItem: (_: string, next: string) => { value = next } }
  Object.defineProperty(globalThis, 'localStorage', { value: localStorage, configurable: true })
}

test('Spielstand bleibt erhalten', () => {
  storage(null)
  assert.deepEqual(load(), { best: {}, muted: false })
  store({ best: { 1: 850, 8: 1000 }, muted: true })
  assert.deepEqual(load(), { best: { 1: 850, 8: 1000 }, muted: true })
})

test('Fehlender, gesperrter oder kaputter Speicher stört nicht', () => {
  for (const broken of ['', 'null', '7', '{"best":null}', '{"best":{"1":"x","2":-5,"3":9999}}']) {
    storage(broken)
    assert.deepEqual(load(), { best: {}, muted: false }, broken)
  }
  Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('gesperrt') }, configurable: true })
  assert.deepEqual(load(), { best: {}, muted: false })
  store({ best: {}, muted: false })
})

test('ab 900 Punkten öffnet sich das nächste Level', () => {
  const walk = { text: '', source: '', silentFrom: 0 }
  const chapters = [{ number: 1 }, { number: 2, walk }, { number: 3 }, { number: 4 }]
  const open = (best: Record<number, number>) => chapters.map((_, i) => isOpen(chapters, i, best))
  assert.deepEqual(open({}), [true, false, false, false])
  assert.deepEqual(open({ 1: 899 }), [true, false, false, false])
  assert.deepEqual(open({ 1: 900 }), [true, true, false, false])
  assert.deepEqual(open({ 1: 900, 2: 0 }), [true, true, true, false], 'nach dem Kreuz geht es ohne Punkte weiter')
  assert.deepEqual(open({ 3: 500 }), [true, false, true, false], 'Geschafftes bleibt offen')
  assert.ok(!passed(chapters[2], { 3: 500 }))
})
