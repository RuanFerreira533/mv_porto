import type { CSSProperties, ReactNode } from 'react'
import { Palavras } from './Palavras'

// Linha do tempo das etapas (pedido do usuário, 2026-12-08: no estilo do portfólio dele). No desktop a
// linha fica no centro e as etapas alternam de lado, com um exemplo (aside) do outro lado; no celular a
// linha fica à esquerda e o exemplo vai embaixo do texto. A linha se preenche de dourado com a ponta no
// meio da tela e cada número acende quando ela chega (.linha-*, globals.css). Sem suporte: tudo aceso.
export function LinhaDoTempo({
  titulo,
  apoio,
  etapas,
  exemplos = [],
  children,
}: {
  titulo: string
  apoio?: string
  etapas: { titulo: string; texto: string }[]
  exemplos?: ReactNode[]
  children?: ReactNode
}) {
  return (
    <section className="contido secao">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
        <h2 className="h2 linhas max-w-[18ch] lg:col-span-7">
          <Palavras texto={titulo} />
        </h2>
        {(apoio || children) && (
          <div className="revela lg:col-span-4 lg:col-start-9 lg:self-end">
            {apoio && <p className="max-w-[40ch] text-cinza">{apoio}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>
        )}
      </div>

      <ol className="relative mt-16 flex flex-col gap-16 lg:mt-24 lg:gap-28">
        <span
          aria-hidden="true"
          className="linha-trilho absolute top-6 bottom-0 left-6 w-px -translate-x-1/2 bg-linha lg:left-1/2"
        >
          <span className="linha-preenche absolute inset-0 origin-top bg-dourado" />
        </span>
        {etapas.map((e, i) => {
          const ultima = i === etapas.length - 1
          const textoEsquerda = i % 2 === 0
          const exemplo = exemplos[i]
          return (
            <li
              key={e.titulo}
              className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-14"
            >
              {/* esconde a linha abaixo do último número */}
              {ultima && (
                <span aria-hidden="true" className="absolute top-6 bottom-0 left-4 w-4 bg-carvao lg:left-1/2 lg:-translate-x-1/2" />
              )}
              <div className="relative z-10 col-start-1 row-span-2 row-start-1 lg:col-start-2 lg:row-span-1">
                <span
                  aria-hidden="true"
                  className={`linha-ponto grid size-12 place-items-center rounded-full border bg-carvao text-[15px] tabular-nums ${
                    ultima ? 'border-dourado bg-dourado text-carvao' : 'border-dourado text-dourado'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div
                className={`revela col-start-2 row-start-1 flex min-w-0 flex-col gap-3 pt-2 ${
                  textoEsquerda ? 'lg:col-start-1 lg:items-end lg:text-right' : 'lg:col-start-3'
                }`}
              >
                <p className="rotulo text-cinza">Etapa {String(i + 1).padStart(2, '0')}</p>
                <h3 className="item">{e.titulo}</h3>
                <p className="max-w-[40ch] text-cinza">{e.texto}</p>
              </div>
              {exemplo && (
                <div
                  className={`demo col-start-2 row-start-2 mt-8 w-full max-w-md lg:row-start-1 lg:mt-0 ${
                    textoEsquerda ? 'lg:col-start-3' : 'lg:col-start-1 lg:justify-self-end'
                  }`}
                >
                  {exemplo}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

// --i escalona as peças de um exemplo (cada uma entra um pouco depois na rolagem)
export const passo = (n: number) => ({ '--i': n }) as CSSProperties
