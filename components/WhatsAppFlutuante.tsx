'use client'

import { usePathname } from 'next/navigation'
import { mensagemDaRota, whatsappLink } from '@/lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

// Único elemento fixo embaixo (spec 0.5). Só aparece com html[data-cta-fora] (o botão do topo saiu
// da tela, ver CtaTopo) e some com o menu aberto (html[data-menu-aberto]). Tudo em CSS: entra crescendo
// com um anel único (.flutuante, globals.css).
export function WhatsAppFlutuante() {
  return (
    <a
      href={whatsappLink(mensagemDaRota(usePathname()))}
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp"
      className="flutuante invisible fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 grid size-14 scale-50 place-items-center rounded-full bg-off text-carvao opacity-0 shadow-[0_6px_24px_rgb(0_0_0/0.35)] transition-[opacity,visibility] duration-300 after:absolute after:inset-0 after:rounded-full after:border after:border-off after:opacity-0 motion-reduce:scale-100 lg:right-8 lg:bottom-8 [html[data-cta-fora]_&]:visible [html[data-cta-fora]_&]:scale-100 [html[data-cta-fora]_&]:opacity-100 [html[data-menu-aberto]_&]:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
