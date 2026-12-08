'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const alvos = '.revela, .linhas, .letras, .traco, .foto-revela'

// Revelação no scroll (classes em globals.css). Só esconde (.espera) o que está
// abaixo da tela quando roda, então sem JS, com movimento reduzido ou no primeiro quadro tudo aparece.
// Fica no fim de cada página, não no layout: com cacheComponents a página hidrata depois do layout, e
// mexer nas classes antes disso dá erro de hidratação. O Next guarda páginas escondidas (display: none),
// que voltam rearmadas; elas são ignoradas aqui e nada usa id.
export function Movimento() {
  const rota = usePathname()

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const revelar = (el: HTMLElement, ordem: number) => {
      observador.unobserve(el)
      el.style.setProperty('--dr', `${Math.min(ordem, 5) * 90}ms`) // os que entram juntos vão em cascata
      if (el.classList.contains('linhas')) numerarLinhas(el)
      el.classList.replace('espera', 'visto')
    }
    const observador = new IntersectionObserver(
      (registros) => {
        let n = 0
        for (const r of registros) {
          if (r.isIntersecting) revelar(r.target as HTMLElement, n++) // basta um registro visível, mesmo numa rolagem brusca
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    // Tab pode focar um link ainda escondido (ex.: na faixa de baixo que o rootMargin ignora): revela na hora.
    const aoFocar = (e: FocusEvent) => {
      let el = (e.target as Element).closest<HTMLElement>('.espera')
      while (el) {
        revelar(el, 0)
        el = el.parentElement?.closest<HTMLElement>('.espera') ?? null
      }
    }
    addEventListener('focusin', aoFocar)
    for (const el of document.querySelectorAll<HTMLElement>(alvos)) {
      if (!el.getClientRects().length) continue
      el.classList.remove('espera', 'visto')
      if (el.getBoundingClientRect().top < innerHeight) continue
      el.classList.add('espera')
      observador.observe(el)
    }

    return () => {
      observador.disconnect()
      removeEventListener('focusin', aoFocar)
    }
  }, [rota])

  return null
}

// Título revelado por linha: palavras na mesma linha recebem o mesmo --i.
function numerarLinhas(el: HTMLElement) {
  let topo = NaN
  let linha = -1
  for (const m of el.querySelectorAll<HTMLElement>('.mascara')) {
    if (m.offsetTop !== topo) {
      topo = m.offsetTop
      linha++
    }
    m.style.setProperty('--i', String(linha))
  }
}
