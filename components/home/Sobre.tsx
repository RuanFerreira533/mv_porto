import Image from 'next/image'
import { site } from '@/content/site'
import { home } from '@/content/home'
import { preenchido } from '@/lib/pendente'
import { Ficha } from '../Ficha'
import { Palavras } from '../Palavras'
import { Pendente } from '../Pendente'

const com = (prefixo: string, valor: string) => (preenchido(valor) ? `${prefixo}${valor.trim()}` : '')

export function Sobre() {
  const foto = site.fotoHero ?? site.fotoSobre
  const registros = [
    { rotulo: 'Registro', valor: com('CREA-SP ', site.crea) },
    { rotulo: 'Formação', valor: com('Engenharia civil · ', site.formacao) },
    { rotulo: 'Especialização', valor: site.especializacao },
    { rotulo: 'Perícias', valor: com('Perito judicial · ', site.cadastrosPericia) },
    { rotulo: 'Associações', valor: site.associacoes },
  ]
  const temRegistros = registros.some((r) => preenchido(r.valor))

  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="contido secao">
      <h2 id="sobre-titulo" className="rotulo revela text-cinza">
        {home.sobre.h2}
      </h2>
      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
        <div className="foto-revela empty:hidden lg:col-span-5">
          {foto ? (
            <div>
              <Image
                src={foto.src}
                alt={foto.alt}
                width={foto.width}
                height={foto.height}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="paralaxe aspect-[4/5] w-full object-cover"
              />
            </div>
          ) : (
            <Pendente oque="foto do Vitor em alta (P01)" className="flex aspect-[4/5] items-end" />
          )}
        </div>
        {/* o nome e, logo abaixo, o texto que o próprio Vitor escreveu */}
        <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <div>
            <p className="rotulo revela text-dourado">{home.sobre.cargo}</p>
            <h3 className="h2-grande letras mt-3">
              <Palavras texto={home.sobre.nome} letras />
            </h3>
            <ul className="traco mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-linha pt-5 text-cinza">
              {home.sobre.valores.map((v) => (
                <li key={v} className="revela flex items-center gap-2">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-dourado" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex max-w-[56ch] flex-col gap-5">
            {home.sobre.paragrafos.map((p) => (
              <p key={p.slice(0, 24)} className="revela text-off/85">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      {temRegistros && (
        <div className="mt-20 lg:mt-28">
          <h3 className="item revela mb-6">{home.sobre.tabela}</h3>
          <Ficha vertical linhas={registros} />
        </div>
      )}

      {site.parceria && (
        <div className="revela mt-20 flex flex-col gap-6 sm:flex-row sm:items-end lg:mt-28">
          {site.parceria.foto && (
            <Image
              src={site.parceria.foto.src}
              alt={site.parceria.foto.alt}
              width={site.parceria.foto.width}
              height={site.parceria.foto.height}
              sizes="240px"
              className="aspect-[4/5] w-48 object-cover"
            />
          )}
          <div>
            <h3 className="rotulo text-cinza">{home.sobre.parceria}</h3>
            <p className="item mt-2">{site.parceria.nome}</p>
            {preenchido(site.parceria.papel) && <p className="mt-1 text-cinza">{site.parceria.papel}</p>}
          </div>
        </div>
      )}
    </section>
  )
}
