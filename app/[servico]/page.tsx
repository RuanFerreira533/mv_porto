import type { Metadata } from 'next'
import { ViewTransition } from 'react'
import { notFound } from 'next/navigation'
import { servicos, servicoPorSlug } from '@/content/servicos'
import { trabalhos } from '@/content/trabalhos'
import { cortar } from '@/lib/texto'
import { Faq } from '@/components/Faq'
import { Movimento } from '@/components/Movimento'
import { Trabalhos } from '@/components/home/Trabalhos'
import { LinhaDoTempo } from '@/components/LinhaDoTempo'
import { Lista } from '@/components/servico/Lista'
import { Topo } from '@/components/servico/Topo'

export function generateStaticParams() {
  return servicos.map((s) => ({ servico: s.slug }))
}

// A página inteira depende do slug (o layout já leva cabeçalho e rodapé): não há casca comum para prefetch.
export const instant = false

// Com cacheComponents não existe `dynamicParams = false`: slug desconhecido chama notFound().
export async function generateMetadata({ params }: PageProps<'/[servico]'>): Promise<Metadata> {
  const servico = servicoPorSlug((await params).servico)
  if (!servico) return {}
  return {
    title: `${servico.h1} | MV Porto Arquitetura & Engenharia`,
    description: cortar(servico.abertura, 155),
  }
}

// Ordem e H2 fixos da spec 4.1.
export default async function PaginaServico({ params }: PageProps<'/[servico]'>) {
  const servico = servicoPorSlug((await params).servico)
  if (!servico) notFound()
  const relacionados = servico.trabalhosRelacionados
    ? trabalhos.filter((t) => t.servicos.includes(servico.slug))
    : []

  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      <div>
        <Topo servico={servico} />
        {/* menos texto (pedido do usuário, 2026-12-08): os 5 primeiros itens */}
        <Lista servico={{ ...servico, inclui: servico.inclui.slice(0, 5) }} />
        <LinhaDoTempo titulo="Como funciona" etapas={servico.etapas} />
        {relacionados.length > 0 && <Trabalhos titulo="Trabalhos relacionados" itens={relacionados} />}
        <Faq titulo="Perguntas frequentes" itens={servico.faq} mensagem={servico.mensagem} />
        <Movimento />
      </div>
    </ViewTransition>
  )
}
