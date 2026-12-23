import assert from 'node:assert/strict'
import { test } from 'node:test'
import { load, store } from '../src/save.ts'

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
