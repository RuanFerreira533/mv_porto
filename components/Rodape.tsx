import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/content/site'
import { servicos } from '@/content/servicos'
import { home } from '@/content/home'
import { BotaoDaRota } from './BotaoDaRota'

const linksSite = [
  { href: '/', rotulo: 'Início' },
  { href: '/#sobre', rotulo: 'Sobre' },
  { href: '/#trabalhos', rotulo: 'Trabalhos' },
  { href: '/#duvidas', rotulo: 'Dúvidas' },
  { href: '/#contato', rotulo: 'Contato' },
]

const link = 'flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-0 lg:py-1'

export function Rodape() {
  const crea = site.crea.trim()
  const cnpj = site.cnpj.trim()
  return (
    // 96 px livres embaixo: o botão flutuante para sobre o vazio, nunca sobre texto (spec 2.4).
    // Organizado (pedido do usuário, 2026-12-08): marca e botão à esquerda, três colunas de links à
    // direita e uma barra final com o texto legal e o ©.
    <footer id="contato" className="contido pt-20 pb-[calc(96px+env(safe-area-inset-bottom))] lg:pt-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="revela flex flex-col items-start gap-6 lg:col-span-4">
          {site.logo ? (
            <Image src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} className="h-auto w-56 lg:w-64" />
          ) : (
            <p className="text-2xl font-medium tracking-[0.04em]">MV PORTO</p>
          )}
          <p className="max-w-[30ch] text-cinza">{home.topo.h1}</p>
          <BotaoDaRota rotulo={home.topo.botao} className="w-full sm:w-auto" />
        </div>

        <nav aria-labelledby="rodape-servicos" className="revela lg:col-span-3 lg:col-start-5">
          <h2 id="rodape-servicos" className="rotulo text-cinza">Serviços</h2>
          <ul className="mt-4">
            {servicos.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className={link}>
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="rodape-site" className="revela lg:col-span-2 lg:col-start-8">
          <h2 id="rodape-site" className="rotulo text-cinza">Site</h2>
          <ul className="mt-4">
            {linksSite.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="revela lg:col-span-3 lg:col-start-10">
          <h2 className="rotulo text-cinza">Contato</h2>
          <ul className="mt-4">
            <li>
              <BotaoDaRota variante="texto" rotulo={`WhatsApp ${site.telefone}`} className={link} />
            </li>
            <li>
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener" className={link}>
                @{site.instagram}
              </a>
            </li>
            {site.areaAtendimento.trim() && <li className="py-2 text-cinza">{site.areaAtendimento}</li>}
            {site.endereco.trim() && <li className="py-2 text-cinza">{site.endereco}</li>}
          </ul>
        </div>
      </div>

      <div className="traco revela mt-16 flex flex-col gap-3 border-t border-linha pt-6 text-[13px] leading-relaxed text-cinza lg:mt-24 lg:flex-row lg:justify-between lg:gap-8">
        <div className="max-w-[90ch] space-y-1">
          <p>
            {site.nome}
            {cnpj && ` · CNPJ ${cnpj}`} · Responsável técnico: {site.responsavel}, engenheiro civil
            {crea && `, CREA-SP ${crea}`}.
          </p>
          <p>
            Os serviços são realizados por engenheiro civil ou outro profissional legalmente habilitado, conforme as
            atribuições de cada serviço.
          </p>
        </div>
        <p className="shrink-0">© 2026 {site.nome}</p>
      </div>
    </footer>
  )
}
