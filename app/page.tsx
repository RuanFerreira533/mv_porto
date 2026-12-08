import { ViewTransition } from 'react'
import { site } from '@/content/site'
import { home, faqHome } from '@/content/home'
import { trabalhos } from '@/content/trabalhos'
import { Faq } from '@/components/Faq'
import { Movimento } from '@/components/Movimento'
import { Cidades } from '@/components/home/Cidades'
import { ComoTrabalho } from '@/components/home/ComoTrabalho'
import { Condicionais } from '@/components/home/Condicionais'
import { Servicos } from '@/components/home/Servicos'
import { Sobre } from '@/components/home/Sobre'
import { Topo } from '@/components/home/Topo'
import { Trabalhos } from '@/components/home/Trabalhos'

// Ordem da spec 3, com o Sobre logo abaixo do topo (pedido do usuário, 2026-12-08). ViewTransition: troca de página sutil (globals.css, .pagina).
export default function Home() {
  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      <div>
        <Topo />
        <Sobre />
        <Servicos />
        <ComoTrabalho />
        <Trabalhos id="trabalhos" itens={trabalhos} apoio={home.trabalhos.apoio} />
        <Condicionais />
        <Faq id="duvidas" titulo={home.faq.h2} itens={faqHome} mensagem={site.mensagemHome} />
        <Cidades />
        <Movimento />
      </div>
    </ViewTransition>
  )
}
