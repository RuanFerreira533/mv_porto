'use client'

import { useEffect, useRef } from 'react'
import { BotaoWhatsApp } from './BotaoWhatsApp'

// Botão principal do topo de cada página. Enquanto nenhum está na tela, grava html[data-cta-fora]
// e o botão flutuante aparece (spec 2.3). Conjuntos no módulo: com o <Activity> do Next a página
// escondida limpa os efeitos e a nova monta em qualquer ordem, então o estado não depende da ordem.
const montados = new Set<Element>()
const visiveis = new Set<Element>()
const atualizar = () =>
  document.documentElement.toggleAttribute('data-cta-fora', montados.size > 0 && visiveis.size === 0)

function useCta(ref: React.RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    montados.add(el)
    // vários registros podem chegar juntos (rolagem brusca): vale o último
    const observador = new IntersectionObserver((registros) => {
      if (registros[registros.length - 1].isIntersecting) visiveis.add(el)
      else visiveis.delete(el)
      atualizar()
    }, { rootMargin: '-72px 0px 0px 0px' }) // desconta o cabeçalho fixo (64 px no celular, 72 px no desktop)
    observador.observe(el)
    return () => {
      observador.disconnect()
      montados.delete(el)
      visiveis.delete(el)
      atualizar()
    }
  }, [ref])
}

export function CtaTopo(props: { mensagem: string; rotulo: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useCta(ref)
  return <BotaoWhatsApp ref={ref} {...props} />
}

// Topo sem botão (home): um marco invisível no pé do topo faz o papel do botão para o flutuante.
export function MarcoCta() {
  const ref = useRef<HTMLSpanElement>(null)
  useCta(ref)
  return <span ref={ref} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px" />
}
