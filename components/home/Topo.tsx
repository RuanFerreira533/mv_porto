import Image from 'next/image'
import { site } from '@/content/site'
import { home } from '@/content/home'
import { atraso } from '@/lib/movimento'
import { MarcoCta } from '../CtaTopo'
import { Palavras } from '../Palavras'

// Topo da home em tela cheia (referência Nivara, pedido do usuário 2026-12-08): foto de fundo, título
// grande embaixo à esquerda; sem apoio nem botões (pedido do usuário, 2026-12-08). É também a entrada do
// site: a foto nasce pequena no centro e cresce até a tela cheia (.entra-palco); o resto espera --intro
// (só CSS, globals.css). O flutuante aparece quando o pé do topo sai da tela (MarcoCta).
export function Topo() {
  const fundo = site.fundoTopo

  return (
    <section className="topo-home relative h-svh min-h-[560px] overflow-hidden overflow-clip">
      <div className="entra-palco absolute inset-0 overflow-hidden">
        {fundo && (
          <Image
            src={fundo.src}
            alt={fundo.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        )}
        {/* escurece em cima (cabeçalho) e embaixo (texto) para o off-white ler bem sobre qualquer foto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/45" />
      </div>

      <div className="contido relative grid h-full content-end gap-6 pb-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-14">
        <div className="lg:col-span-9">
          <p className="rotulo entra max-w-[30ch] text-off/80 lg:max-w-none" style={atraso(0)}>
            {home.topo.rotulo}
          </p>
          <h1 className="h1-home entra-palavras mt-3 lg:mt-5" style={atraso(60)}>
            <Palavras texto={home.topo.h1} />
          </h1>
        </div>
      </div>
      <MarcoCta />
    </section>
  )
}
