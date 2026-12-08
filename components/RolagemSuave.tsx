'use client'

import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

// Rolagem com inércia, como no Nivara (pedido do usuário, 2026-12-08). Só roda da roda do mouse/trackpad:
// no toque o celular já rola com inércia nativa. Com movimento reduzido fica a rolagem do navegador.
// Links "/#secao" na mesma página: o Lenis rola até o topo da seção (o padding dela já respira abaixo do
// cabeçalho). Sem isso o Next rolava nativo e o Lenis puxava de volta para o meio (relato do usuário, 2026-12-08).
export function RolagemSuave() {
  const lenis = useRef<Lenis | null>(null)
  const voltando = useRef(false)
  const caminho = usePathname()

  // voltar/avançar do navegador: deixa o navegador restaurar a posição em vez de ir ao topo
  useEffect(() => {
    const marca = () => (voltando.current = true)
    addEventListener('popstate', marca)
    return () => removeEventListener('popstate', marca)
  }, [])

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const l = new Lenis({ lerp: 0.1, autoRaf: true })
    lenis.current = l
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!a || a.pathname !== location.pathname || !a.hash) return
      const alvo = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      if (!alvo) return
      e.preventDefault()
      history.pushState(null, '', a.hash)
      l.scrollTo(alvo, { duration: 1.2 })
    }
    document.addEventListener('click', clique, true)
    return () => {
      document.removeEventListener('click', clique, true)
      l.destroy()
      lenis.current = null
    }
  }, [])

  // Página nova começa no topo (relato do usuário, 2026-12-08: o cartão de serviço abria a página no meio,
  // porque o Lenis mantinha a posição da página anterior). Com #âncora, vai direto para a seção.
  useEffect(() => {
    if (voltando.current) {
      voltando.current = false
      return
    }
    const alvo = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (lenis.current) lenis.current.scrollTo(alvo || 0, { immediate: true, force: true })
    else if (alvo) alvo.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [caminho])

  return null
}
