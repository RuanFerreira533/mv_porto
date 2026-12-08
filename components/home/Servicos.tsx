import Image from 'next/image'
import Link from 'next/link'
import { servicos } from '@/content/servicos'
import { home } from '@/content/home'
import { Palavras } from '../Palavras'

// Serviços em cards com foto (pedido do usuário, 2026-12-08: menos texto, mais imagem). O resumo de
// cada serviço fica na página dele. A foto é decorativa aqui (alt vazio): o nome já diz o destino do link.
export function Servicos() {
  return (
    <section id="servicos" className="contido secao faixa">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
        <h2 className="h2 linhas lg:col-span-6">
          <Palavras texto={home.servicos.h2} />
        </h2>
        <p className="revela max-w-[40ch] text-cinza lg:col-span-4 lg:col-start-9 lg:self-end">{home.servicos.apoio}</p>
      </div>
      <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {servicos.map((s, i) => (
          <li key={s.slug} className="revela">
            <Link href={`/${s.slug}`} className="cartao group block">
              <div className="foto-revela bg-grafite">
                {s.foto && (
                  <div>
                    <Image
                      src={s.foto.src}
                      alt=""
                      width={s.foto.width}
                      height={s.foto.height}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="paralaxe aspect-[4/3] w-full object-cover"
                    />
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-4 border-t border-linha pt-4">
                <span className="rotulo text-dourado">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="item flex-1">{s.nome}</h3>
                <span
                  aria-hidden="true"
                  className="text-cinza transition-transform duration-500 ease-saida group-hover:translate-x-1 group-hover:text-off"
                >
                  →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
