import { test } from 'node:test'
import assert from 'node:assert/strict'
import { preenchido, preenchidos } from './pendente.ts'

test('preenchido recusa vazio, espaços, null e undefined', () => {
  assert.equal(preenchido(''), false)
  assert.equal(preenchido('  '), false)
  assert.equal(preenchido(null), false)
  assert.equal(preenchido(undefined), false)
  assert.equal(preenchido('x'), true)
})

test('preenchidos remove só as linhas sem valor e mantém a ordem', () => {
  const linhas = [
    { rotulo: 'Registro', valor: '' },
    { rotulo: 'Atuação', valor: 'Engenharia civil e diagnóstica' },
    { rotulo: 'X', valor: '  ' },
  ]
  assert.deepEqual(preenchidos(linhas), [{ rotulo: 'Atuação', valor: 'Engenharia civil e diagnóstica' }])
})
