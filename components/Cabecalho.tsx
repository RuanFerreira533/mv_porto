import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/content/site'
import { BotaoDaRota } from './BotaoDaRota'
import { MenuCelular } from './MenuCelular'

export const linksPrincipais = [
  { href: '/#servicos', rotulo: 'Serviços' },
  { href: '/#sobre', rotulo: 'Sobre' },
  { href: '/#trabalhos', rotulo: 'Trabalhos' },
  { href: '/#contato', rotulo: 'Contato' },
]

export function Marca() {
  return (
    <Link href="/" className="flex h-12 items-center text-[15px] font-medium tracking-[0.04em]">
      {site.logo ? (
        <Image src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} preload className="h-8 w-auto lg:h-9" />
      ) : (
        'MV PORTO'
      )}
    </Link>
  )
}

// Fixo e sem fundo: só as letras, que trocam de cor sozinhas sobre o que passa por baixo
// (.cabecalho, mix-blend difference no globals.css). O conteúdo desce na abertura.
export function Cabecalho() {
  return (
    <header className="cabecalho fixed inset-x-0 top-0 z-40 text-off">
      <div className="entra-topo contido flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Marca />
        <p className="hidden text-sm text-cinza xl:block">Engenheiro civil e perito judicial · São Paulo</p>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          <ul className="flex gap-6 text-[15px]">
            {linksPrincipais.map((l) => (
              <li key={l.href}>
                {/* sublinhado que se desenha da esquerda e sai pela direita */}
                <Link
                  href={l.href}
                  className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-saida hover:after:origin-left hover:after:scale-x-100 motion-reduce:after:transition-none"
                >
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <BotaoDaRota variante="secundario" rotulo="Pedir orçamento" />
        </nav>
        <MenuCelular />
      </div>
    </header>
  )
}
