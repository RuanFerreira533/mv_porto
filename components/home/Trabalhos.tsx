import Image from 'next/image'
import type { Trabalho } from '@/content/trabalhos'
import { instagramUrl } from '@/content/trabalhos'
import { home } from '@/content/home'
import { Pendente } from '../Pendente'
import { Palavras } from '../Palavras'

// Lista de trabalhos reais (spec 3.5). Toda imagem leva etiqueta; sem imagem, o item fica só com o texto.
export function Trabalhos({
  itens,
  titulo = home.trabalhos.h2,
  apoio,
  id,
  faixa = true,
}: {
  itens: Trabalho[]
  titulo?: string
  apoio?: string
  id?: string
  faixa?: boolean
}) {
  return (
    <section id={id} className={`contido secao ${faixa ? 'faixa' : ''}`}>
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
        <h2 className="h2 linhas lg:col-span-6">
          <Palavras texto={titulo} />
        </h2>
        {apoio && <p className="revela max-w-[40ch] text-cinza lg:col-span-4 lg:col-start-9 lg:self-end">{apoio}</p>}
      </div>
      <ul className="traco mt-12 border-t border-linha lg:mt-20">
        {itens.map((t) => (
          <li key={t.titulo} className="trabalho revela grid gap-6 border-b border-linha py-8 lg:grid-cols-12 lg:gap-8 lg:py-12">
            <div className="lg:col-span-4">
              <h3 className="item">
                <a href={t.link} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">
                  {t.titulo}
                </a>
              </h3>
              <p className="mt-2 text-cinza">{t.subtitulo}</p>
            </div>
            <div className="grid gap-4 empty:hidden sm:grid-cols-2 lg:col-span-8">
              {t.imagens.length ? (
                t.imagens.map((img, i) => (
                  <figure key={img.src} className="foto-revela relative">
                    {/* div: recebe o assentar da revelação; a img, o paralaxe e o zoom do hover */}
                    <div>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="paralaxe aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    {t.etiquetas[i] && (
                      <figcaption className="rotulo absolute top-3 left-3 bg-carvao/80 px-2 py-1">{t.etiquetas[i]}</figcaption>
                    )}
                  </figure>
                ))
              ) : (
                <Pendente oque="fotos do trabalho com etiqueta (P15)" className="sm:col-span-2" />
              )}
            </div>
          </li>
        ))}
      </ul>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener"
        className="revela group mt-8 inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
      >
        {home.trabalhos.link}{' '}
        <span aria-hidden="true" className="transition-transform duration-500 ease-saida group-hover:translate-x-1">
          →
        </span>
      </a>
    </section>
  )
}
