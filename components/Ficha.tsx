import { preenchidos } from '@/lib/pendente'
import { atraso } from '@/lib/movimento'

// Ficha técnica em `dl`. Linha sem valor some (spec 0.8); sem nenhuma linha, a ficha inteira some.
// O fio de cima se desenha e as linhas sobem em cascata no scroll; com `entrada` (ms) também abrem
// junto com o topo da página.
export function Ficha({
  linhas,
  vertical = false,
  entrada,
}: {
  linhas: { rotulo: string; valor: string }[]
  vertical?: boolean
  entrada?: number
}) {
  const visiveis = preenchidos(linhas)
  if (!visiveis.length) return null
  const abre = entrada !== undefined
  return (
    <dl
      className={`traco ${abre ? 'entra-traco' : ''} ${
        vertical
          ? 'border-t border-linha'
          : 'grid grid-cols-2 gap-x-5 border-t border-linha lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-x-8'
      }`}
      style={abre ? atraso(entrada) : undefined}
    >
      {visiveis.map((l, i) => (
        <div
          key={l.rotulo}
          className={`revela ${abre ? 'entra' : ''} ${
            vertical
              ? 'grid gap-1 border-b border-linha py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]'
              : 'border-b border-linha py-4 lg:border-b-0 lg:py-6'
          }`}
          style={abre ? atraso(entrada + 100 + i * 60) : undefined}
        >
          <dt className="rotulo text-cinza">{l.rotulo}</dt>
          <dd className={vertical ? "text-[15px] lg:text-base" : "mt-1 text-[15px] leading-snug lg:text-base"}>{l.valor}</dd>
        </div>
      ))}
    </dl>
  )
}
