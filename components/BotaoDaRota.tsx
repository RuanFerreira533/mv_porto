'use client'

import { usePathname } from 'next/navigation'
import { mensagemDaRota } from '@/lib/whatsapp'
import { BotaoWhatsApp } from './BotaoWhatsApp'

// Botões do layout (cabeçalho, menu, rodapé) usam a mensagem da página atual (spec 0.4).
export function BotaoDaRota(props: Omit<Parameters<typeof BotaoWhatsApp>[0], 'mensagem'>) {
  return <BotaoWhatsApp mensagem={mensagemDaRota(usePathname())} {...props} />
}
