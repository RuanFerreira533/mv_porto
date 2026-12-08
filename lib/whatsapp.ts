import { site } from '../content/site.ts'
import { servicoPorSlug } from '../content/servicos.ts'

export function whatsappLink(mensagem: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

// Uma mensagem por página (spec 0.4): a do serviço da rota, senão a da home.
export function mensagemDaRota(pathname: string): string {
  return servicoPorSlug(pathname.replace(/^\/|\/$/g, ''))?.mensagem ?? site.mensagemHome
}
