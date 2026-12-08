import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cortar } from './texto.ts'

test('cortar mantém texto curto e corta o longo sem quebrar palavra', () => {
  assert.equal(cortar('curto', 155), 'curto')
  const longo = 'palavra '.repeat(30).trim()
  const r = cortar(longo, 155)
  assert.ok(r.length <= 155)
  assert.match(r, /palavra…$/)
})
