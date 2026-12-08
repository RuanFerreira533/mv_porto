import { BotaoWhatsApp } from './BotaoWhatsApp'
import { Palavras } from './Palavras'

// Perguntas frequentes em details/summary nativo (spec 3.7): acessível e sem JavaScript. name="faq":
// abrir uma fecha a outra (sanfona exclusiva do próprio navegador).
export function Faq({
  titulo,
  itens,
  mensagem,
  id,
}: {
  titulo: string
  itens: { pergunta: string; resposta: string }[]
  mensagem: string
  id?: string
}) {
  return (
    <section id={id} className="contido secao secao-clara grid gap-10 lg:grid-cols-12 lg:gap-8">
      {/* título e link acompanham as perguntas até o fim (fixos enquanto elas rolam) */}
      <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <h2 className="h2 linhas">
          <Palavras texto={titulo} />
        </h2>
        <p className="revela mt-5 text-cinza">
          Não achou sua dúvida?{' '}
          <BotaoWhatsApp variante="texto" mensagem={mensagem} rotulo="Pergunte no WhatsApp" className="text-off" />
        </p>
      </div>
      <div className="traco border-t border-linha lg:col-span-8">
        {itens.map((i) => (
          <details key={i.pergunta} name="faq" className="faq revela group border-b border-linha">
            <summary className="item flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
              {i.pergunta}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 transition-transform duration-500 ease-saida group-open:rotate-180"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-off" />
                <span className="absolute inset-y-0 left-1/2 w-px bg-off transition-transform duration-500 ease-saida group-open:scale-y-0" />
              </span>
            </summary>
            <p className="faq-resposta max-w-[62ch] pb-6 text-cinza">{i.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
