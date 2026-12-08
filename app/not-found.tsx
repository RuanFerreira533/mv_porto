import Link from 'next/link'
import { ViewTransition } from 'react'
import { site } from '@/content/site'
import { servicos } from '@/content/servicos'
import { atraso } from '@/lib/movimento'
import { CtaTopo } from '@/components/CtaTopo'
import { Movimento } from '@/components/Movimento'
import { Palavras } from '@/components/Palavras'

// 404 (spec 1). Mesma abertura das outras páginas.
export default function NotFound() {
  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      <section className="contido grid gap-12 pt-28 lg:grid-cols-12 lg:gap-8 lg:pt-40">
        <div className="lg:col-span-6">
          <h1 className="h1-servico entra-palavras max-w-[12ch]">
            <Palavras texto="Página não encontrada" />
          </h1>
          <p className="entra mt-6 max-w-[40ch] text-off/85" style={atraso(300)}>
            O endereço pode ter mudado. Veja os serviços ou fale direto comigo no WhatsApp.
          </p>
          <div className="entra-fade" style={atraso(250)}>
            <CtaTopo
              mensagem={site.mensagemHome}
              rotulo="Pedir orçamento no WhatsApp"
              className="mt-8 w-full sm:w-auto"
            />
          </div>
        </div>
        <nav aria-labelledby="nf-servicos" className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <h2 id="nf-servicos" className="rotulo entra text-cinza" style={atraso(350)}>
            Serviços
          </h2>
          <ul className="traco entra-traco mt-3 border-t border-linha" style={atraso(400)}>
            {servicos.map((s, i) => (
              <li key={s.slug} className="entra border-b border-linha" style={atraso(380 + i * 30)}>
                <Link href={`/${s.slug}`} className="flex min-h-12 items-center py-2 underline-offset-4 hover:underline">
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Movimento />
      </section>
    </ViewTransition>
  )
}
