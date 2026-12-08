import Image from 'next/image'
import { site } from '@/content/site'
import type { Servico } from '@/content/servicos'
import { atraso } from '@/lib/movimento'
import { MarcoCta } from '../CtaTopo'
import { Ficha } from '../Ficha'
import { Palavras } from '../Palavras'

// Topo da página de serviço (pedido do usuário, 2026-12-08): sem trilha, rótulo, botão nem selo soltos.
// Duas colunas da mesma altura: à esquerda o título em cima e a abertura descendo até o pé da foto;
// à direita a foto, alinhada ao topo do título. O flutuante do WhatsApp aparece quando o topo sai da tela
// (MarcoCta). A foto não tem zoom de paralaxe (as provisórias são pequenas).
export function Topo({ servico }: { servico: Servico }) {
  const foto = servico.foto
  return (
    <section className="contido relative pt-28 lg:pt-40">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-8 lg:col-span-6 lg:justify-between">
          <h1 className="h1-servico entra-palavras max-w-[14ch]" style={atraso(80)}>
            <Palavras texto={servico.h1} />
          </h1>
          <p className="entra max-w-[44ch] text-[19px] leading-[1.45] text-off/85" style={atraso(300)}>
            {servico.abertura}
          </p>
        </div>
        {foto && (
          // .entra-foto: o quadro abre do centro junto com a abertura da página (globals.css)
          <figure className="entra-foto overflow-hidden lg:col-span-6" style={{ '--intro': '250ms' } as React.CSSProperties}>
            <Image
              src={foto.src}
              alt={foto.alt}
              width={foto.width}
              height={foto.height}
              preload
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        )}
      </div>

      <div className="mt-12 lg:mt-16">
        <Ficha
          entrada={480}
          linhas={[
            { rotulo: 'Para quem', valor: servico.ficha.paraQuem },
            { rotulo: 'Você recebe', valor: servico.ficha.voceRecebe },
            { rotulo: 'Atendimento', valor: site.areaAtendimento },
            { rotulo: 'Orçamento', valor: 'Sem compromisso, pelo WhatsApp' },
          ]}
        />
      </div>
      <MarcoCta />
    </section>
  )
}
