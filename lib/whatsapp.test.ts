import { test } from 'node:test'
import assert from 'node:assert/strict'
import { whatsappLink, mensagemDaRota } from './whatsapp.ts'
import { site } from '../content/site.ts'

test('home gera exatamente o link da spec 0.4', () => {
  assert.equal(
    whatsappLink('Olá, Vitor! Vim pelo site da MV Porto e gostaria de um orçamento.'),
    'https://wa.me/5511995417795?text=Ol%C3%A1%2C%20Vitor!%20Vim%20pelo%20site%20da%20MV%20Porto%20e%20gostaria%20de%20um%20or%C3%A7amento.'
  )
})

test('quebra de linha vira %0A', () => {
  assert.match(whatsappLink('a\nb'), /text=a%0Ab$/)
})

test('mensagemDaRota: serviço, home e rota desconhecida', () => {
  assert.match(mensagemDaRota('/pericia-judicial'), /perícia ou assistência técnica/)
  assert.equal(mensagemDaRota('/'), site.mensagemHome)
  assert.equal(mensagemDaRota('/nao-existe'), site.mensagemHome)
})
