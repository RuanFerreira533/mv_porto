import { site } from '@/content/site'
import { home } from '@/content/home'
import { BotaoWhatsApp } from '../BotaoWhatsApp'
import { LinhaDoTempo } from '../LinhaDoTempo'
import { exemplosEtapas } from './ExemplosEtapas'

export function ComoTrabalho() {
  const { h2, apoio, etapas, botao } = home.comoTrabalho
  return (
    <LinhaDoTempo titulo={h2} apoio={apoio} etapas={etapas} exemplos={exemplosEtapas}>
      <BotaoWhatsApp mensagem={site.mensagemHome} rotulo={botao} className="w-full sm:w-auto" />
    </LinhaDoTempo>
  )
}
