import { test } from 'node:test'
import assert from 'node:assert/strict'
import { servicos, servicoPorSlug, respostaArea } from './servicos.ts'
import { home, faqHome } from './home.ts'
import { trabalhos } from './trabalhos.ts'
import { site } from './site.ts'

const SLUGS = ['pericia-judicial', 'laudos-de-engenharia', 'inspecao-predial', 'vistoria-apartamento-na-planta', 'avaliacao-de-imoveis', 'projetos', 'gerenciamento-e-fiscalizacao-de-obras', 'regularizacao-de-imoveis', 'consultoria-tecnica']

test('os 9 slugs, na ordem da spec', () => assert.deepEqual(servicos.map((s) => s.slug), SLUGS))

test('grupos: 5 de diagnóstico, 4 de projetos e obras', () => {
  assert.equal(servicos.filter((s) => s.grupo === 'diagnostico').length, 5)
  assert.equal(servicos.filter((s) => s.grupo === 'projetos-obras').length, 4)
})

test('outros aponta para 2 serviços existentes e diferentes do próprio', () => {
  for (const s of servicos) {
    assert.equal(s.outros.length, 2, s.slug)
    assert.notEqual(s.outros[0], s.outros[1], s.slug)
    for (const o of s.outros) {
      assert.ok(servicoPorSlug(o), `${s.slug} → ${o}`)
      assert.notEqual(o, s.slug)
    }
  }
})

test('toda mensagem começa com "Olá, Vitor! Vim pelo site da MV Porto e"', () => {
  for (const s of servicos) assert.ok(s.mensagem.startsWith('Olá, Vitor! Vim pelo site da MV Porto e'), s.slug)
})

test('cada serviço tem inclui ≥ 3, etapas ≥ 3, paraQuemE ≥ 3 e faq entre 3 e 5', () => {
  for (const s of servicos) {
    assert.ok(s.inclui.length >= 3, s.slug)
    assert.ok(s.etapas.length >= 3, s.slug)
    assert.ok(s.paraQuemE.length >= 3, s.slug)
    assert.ok(s.faq.length >= 3 && s.faq.length <= 5, s.slug)
  }
})

test('só projetos e gerenciamento têm trabalhosRelacionados', () => {
  assert.deepEqual(
    servicos.filter((s) => s.trabalhosRelacionados).map((s) => s.slug),
    ['projetos', 'gerenciamento-e-fiscalizacao-de-obras']
  )
})

test('resposta da área: preenchida usa a área, vazia manda chamar no WhatsApp', () => {
  assert.equal(respostaArea(''), 'Me chama no WhatsApp com a cidade do imóvel e eu confirmo se atendo.')
  assert.match(respostaArea('São Paulo e região'), /^São Paulo e região\. /)
})

test('nenhuma string em servicos, home, trabalhos e site contém "[A CONFIRMAR"', () => {
  const visitar = (v: unknown, caminho: string): void => {
    if (typeof v === 'string') assert.ok(!v.includes('[A CONFIRMAR'), caminho)
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) visitar(x, `${caminho}.${k}`)
  }
  visitar({ servicos, home, faqHome, trabalhos, site }, 'conteudo')
})
