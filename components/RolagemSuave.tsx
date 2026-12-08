'use client'

import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'

// Rolagem com inércia, como no Nivara (pedido do usuário, 2026-12-08). Só roda da roda do mouse/trackpad:
// no toque o celular já rola com inércia nativa. Com movimento reduzido fica a rolagem do navegador.
// Links "/#secao" na mesma página: o Lenis rola até o topo da seção (o padding dela já respira abaixo do
// cabeçalho). Sem isso o Next rolava nativo e o Lenis puxava de volta para o meio (relato do usuário, 2026-12-08).
export function RolagemSuave() {
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const lenis = new Lenis({ lerp: 0.1, autoRaf: true })
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!a || a.pathname !== location.pathname || !a.hash) return
      const alvo = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      if (!alvo) return
      e.preventDefault()
      history.pushState(null, '', a.hash)
      lenis.scrollTo(alvo, { duration: 1.2 })
    }
    document.addEventListener('click', clique, true)
    return () => {
      document.removeEventListener('click', clique, true)
      lenis.destroy()
    }
  }, [])
  return null
}
