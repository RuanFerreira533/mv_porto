import { notaLegalPadrao, type Servico } from '@/content/servicos'
import { Palavras } from '../Palavras'

// "O que inclui" numerado, com a nota legal no fim (spec 4.1 e 0.7). O número é o detalhe dourado.
export function Lista({ servico }: { servico: Servico }) {
  return (
    <section id="o-que-inclui" className="contido secao faixa grid gap-10 lg:grid-cols-12 lg:gap-8">
      {/* o título acompanha a lista até o fim (fixo enquanto ela rola) */}
      <h2 className="h2 linhas lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <Palavras texto="O que inclui" />
      </h2>
      <div className="lg:col-span-8">
        <ol className="traco border-t border-linha">
          {servico.inclui.map((item, i) => (
            <li key={item} className="revela flex gap-5 border-b border-linha py-5 lg:gap-8">
              <span className="rotulo w-6 shrink-0 pt-1 text-dourado">{String(i + 1).padStart(2, '0')}</span>
              <span className="lg:text-xl">{item}</span>
            </li>
          ))}
        </ol>
        {servico.complemento && <p className="revela mt-6 text-off/85">{servico.complemento}</p>}
        <p className="revela mt-6 max-w-[62ch] text-sm text-cinza">{servico.notaLegal ?? notaLegalPadrao}</p>
      </div>
    </section>
  )
}
