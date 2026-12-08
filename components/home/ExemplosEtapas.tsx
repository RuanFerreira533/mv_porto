import type { ReactNode } from 'react'
import { passo } from '../LinhaDoTempo'

// Exemplos de cada etapa de "Como trabalho", acontecendo conforme a rolagem (.demo-*, globals.css).
// São ilustrações do processo (aria-hidden): nada de cliente, laudo ou número real.

function Cartao({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="rounded-xl border border-linha bg-grafite/40 p-5 text-sm">
      {children}
    </div>
  )
}

const balaoDele = 'demo-peca max-w-[84%] self-start rounded-2xl rounded-tl-sm bg-off/10 px-3.5 py-2.5'
const balaoMeu = 'demo-peca max-w-[84%] self-end rounded-2xl rounded-tr-sm bg-dourado px-3.5 py-2.5 text-carvao'

// 1. Conversa: as mensagens chegam uma a uma
function Conversa() {
  return (
    <Cartao>
      <div className="flex items-center gap-3 border-b border-linha pb-3">
        <span className="grid size-8 place-items-center rounded-full bg-off/10 text-xs">C</span>
        <p className="leading-tight">
          Cliente
          <span className="block text-xs text-cinza">online</span>
        </p>
      </div>
      <div className="mt-4 flex flex-col gap-2.5">
        <p className={balaoDele} style={passo(0)}>
          Oi, Vitor! Apareceu uma rachadura na parede da sala.
        </p>
        <p className={balaoDele} style={passo(1)}>
          <span className="flex gap-1.5">
            <span className="size-10 rounded-md bg-off/15" />
            <span className="size-10 rounded-md bg-off/15" />
            <span className="size-10 rounded-md bg-off/15" />
          </span>
        </p>
        <p className={balaoMeu} style={passo(2)}>
          Obrigado pelas fotos! Já te mando o orçamento.
        </p>
      </div>
    </Cartao>
  )
}

// 2. Visita técnica: os itens da vistoria vão sendo marcados
function Visita() {
  const itens = ['Fachada e cobertura', 'Estrutura aparente', 'Instalações', 'Medições e fotos']
  return (
    <Cartao>
      <p className="flex justify-between text-cinza">
        Vistoria no imóvel <span>4 itens</span>
      </p>
      <ul className="mt-4 flex flex-col gap-2">
        {itens.map((t, i) => (
          <li key={t} className="demo-peca flex items-center gap-3 rounded-lg border border-linha px-3 py-2.5" style={passo(i)}>
            <span className="demo-marca grid size-5 place-items-center rounded-full bg-dourado text-[11px] text-carvao" style={passo(i)}>
              ✓
            </span>
            {t}
          </li>
        ))}
      </ul>
    </Cartao>
  )
}

// 3. Análise: cada achado ganha um grau
function Analise() {
  const achados = [
    { t: 'Fissura em alvenaria', grau: 'Médio', w: '55%' },
    { t: 'Infiltração na laje', grau: 'Alto', w: '85%' },
    { t: 'Reboco descolando', grau: 'Baixo', w: '30%' },
  ]
  return (
    <Cartao>
      <p className="text-cinza">Diagnóstico · base nas normas técnicas</p>
      <ul className="mt-4 flex flex-col gap-4">
        {achados.map((a, i) => (
          <li key={a.t} className="demo-peca" style={passo(i)}>
            <p className="flex justify-between">
              {a.t} <span className="text-dourado">{a.grau}</span>
            </p>
            <span className="mt-2 block h-1 rounded-full bg-off/10">
              <span className="demo-barra block h-full rounded-full bg-dourado" style={{ ...passo(i), width: a.w }} />
            </span>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}

// 4. Entrega: o documento se completa e é assinado
function Entrega() {
  return (
    <Cartao>
      <div className="flex items-start justify-between">
        <p className="item">Laudo técnico</p>
        <span className="demo-peca rounded border border-dourado px-2 py-0.5 text-xs text-dourado" style={passo(3)}>
          ART
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {['92%', '78%', '86%', '60%'].map((w, i) => (
          <span key={w} className="demo-barra block h-2 rounded-full bg-off/10" style={{ ...passo(i * 0.5), width: w }} />
        ))}
      </div>
      <p className="demo-peca mt-5 flex items-center gap-2 border-t border-linha pt-4 text-cinza" style={passo(2.5)}>
        <span className="grid size-5 place-items-center rounded-full bg-dourado text-[11px] text-carvao">✓</span>
        Explicado em uma conversa, sem jargão
      </p>
    </Cartao>
  )
}

export const exemplosEtapas = [<Conversa key="1" />, <Visita key="2" />, <Analise key="3" />, <Entrega key="4" />]
