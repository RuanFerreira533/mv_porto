'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { site } from '@/content/site'
import { grupos, servicos, type Grupo } from '@/content/servicos'
import { BotaoDaRota } from './BotaoDaRota'

const linksSite = [
  { href: '/#sobre', rotulo: 'Sobre' },
  { href: '/#trabalhos', rotulo: 'Trabalhos' },
  { href: '/#duvidas', rotulo: 'Dúvidas' },
  { href: '/#contato', rotulo: 'Contato' },
]

// Menu do celular em tela cheia (spec 2.2): foco preso, Esc fecha, foco volta para "Menu".
// Abre como cortina e os itens entram em cascata (globals.css); .tema-escuro o mantém escuro sobre a seção clara.
export function MenuCelular() {
  const [aberto, setAberto] = useState(false)
  const pathname = usePathname()
  const botaoMenu = useRef<HTMLButtonElement>(null)
  const botaoFechar = useRef<HTMLButtonElement>(null)
  const painel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!aberto) return
    const html = document.documentElement
    const menu = botaoMenu.current
    html.style.overflow = 'hidden'
    html.setAttribute('data-menu-aberto', '')
    botaoFechar.current?.focus()

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setAberto(false)
      if (e.key !== 'Tab' || !painel.current) return
      const focaveis = painel.current.querySelectorAll<HTMLElement>('a[href], button')
      const primeiro = focaveis[0]
      const ultimo = focaveis[focaveis.length - 1]
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault()
        ultimo.focus()
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault()
        primeiro.focus()
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      html.style.overflow = ''
      html.removeAttribute('data-menu-aberto')
      menu?.focus({ preventScroll: true })
    }
  }, [aberto])

  const fechar = () => setAberto(false)
  // ordem de entrada dos itens na cascata (.menu-item, globals.css)
  let ordem = 0
  const cascata = () => ({ '--i': ordem++ }) as CSSProperties

  return (
    <>
      <button
        ref={botaoMenu}
        type="button"
        aria-expanded={aberto}
        aria-controls={aberto ? 'menu-celular' : undefined}
        onClick={() => setAberto(true)}
        className="-mr-3 h-12 min-w-12 px-3 text-[15px] lg:hidden"
      >
        Menu
      </button>
      {aberto && (
        <div
          ref={painel}
          id="menu-celular"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="tema-escuro menu-painel fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-grafite text-off lg:hidden"
        >
          <div className="contido flex h-16 items-center justify-between border-b border-linha">
            <Link href="/" onClick={fechar} className="flex h-12 items-center text-[15px] font-medium tracking-[0.04em]">
              {site.logo ? (
                <Image src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} className="h-8 w-auto" />
              ) : (
                'MV PORTO'
              )}
            </Link>
            <button ref={botaoFechar} type="button" onClick={fechar} className="-mr-3 h-12 min-w-12 px-3 text-[15px]">
              Fechar
            </button>
          </div>
          <nav aria-label="Menu" className="contido pt-6 pb-10">
            {(Object.keys(grupos) as Grupo[]).map((g) => (
              <div key={g} className="mb-6">
                <h2 className="rotulo menu-item mb-1 text-cinza" style={cascata()}>
                  {grupos[g]}
                </h2>
                <ul>
                  {servicos
                    .filter((s) => s.grupo === g)
                    .map((s) => {
                      const atual = pathname === `/${s.slug}`
                      return (
                        <li key={s.slug} className="menu-item" style={cascata()}>
                          <Link
                            href={`/${s.slug}`}
                            onClick={fechar}
                            aria-current={atual ? 'page' : undefined}
                            className={`item flex min-h-12 items-center border-l py-1 pl-3 ${
                              atual ? 'border-dourado' : 'border-transparent'
                            }`}
                          >
                            {s.nome}
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              </div>
            ))}
            <ul className="menu-item flex flex-wrap gap-x-5 border-t border-linha pt-4" style={cascata()}>
              {linksSite.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={fechar} className="flex min-h-12 items-center underline-offset-4 hover:underline">
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu-item" style={cascata()}>
              <BotaoDaRota rotulo="Pedir orçamento no WhatsApp" className="mt-6 w-full" />
              <a
                href={`https://instagram.com/${site.instagram}`}
                target="_blank"
                rel="noopener"
                className="mt-4 flex min-h-12 items-center text-cinza underline-offset-4 hover:underline"
              >
                Instagram @{site.instagram}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
