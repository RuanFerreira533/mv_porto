// Textos da home (spec 2.5, 3.1, 3.2, 3.3, 3.4, 3.5, 3.7).
import { site } from './site.ts'
import { respostaArea } from './servicos.ts'

export const home = {
  topo: {
    rotulo: 'Engenharia civil · Perícias · Laudos · Obras',
    h1: 'Engenharia que gera segurança.', // A CONFIRMAR (P16): slogan oficial
    botao: 'Pedir orçamento no WhatsApp',
  },
  servicos: {
    h2: 'Do diagnóstico à obra',
    apoio: 'Escolha um serviço para ver o que inclui e como funciona.',
    link: 'Ver serviço',
  },
  sobre: {
    h2: 'Sobre',
    nome: 'Vitor Porto',
    cargo: 'Engenheiro civil · Perito judicial',
    // valores das artes do próprio Instagram (banner da MV Porto)
    valores: ['Ética', 'Precisão', 'Confiança'],
    // texto escrito pelo próprio Vitor (post de 26/11/2026, BRIEFING.md), parágrafos 2 e 3
    paragrafos: [
      'Sou Vitor Porto, engenheiro civil e perito judicial, responsável pela MV Porto Arquitetura & Engenharia. Escolhi trabalhar com engenharia porque gosto de investigar o que está acontecendo, explicar com clareza o que encontrei e ajudar as pessoas a decidir o que fazer a partir dali.',
      'É com esse cuidado que acompanho síndicos, administradoras e proprietários em inspeções, laudos, avaliações de imóveis, projetos, obras e reformas. Afinal, por trás de cada vistoria tem alguém querendo cuidar bem da própria casa ou do condomínio que tantas famílias chamam de lar.',
    ],
    tabela: 'Formação e registros',
    parceria: 'Parceria em arquitetura',
  },
  comoTrabalho: {
    h2: 'Investigar, explicar e ajudar a decidir.',
    apoio: 'É assim em quase todos os serviços, de uma vistoria a um projeto.',
    etapas: [
      {
        titulo: 'Conversa',
        texto: 'Você me conta o caso pelo WhatsApp, com fotos se puder. Orçamento sem compromisso.',
      },
      { titulo: 'Visita técnica', texto: 'Vou até o imóvel ver de perto, medir e registrar.' },
      { titulo: 'Análise', texto: 'Investigo as causas com base nas normas técnicas.' },
      {
        titulo: 'Entrega e explicação',
        texto: 'Entrego o laudo ou o projeto e explico o que fazer.',
      },
    ],
    botao: 'Começar pela conversa',
  },
  trabalhos: {
    h2: 'Trabalhos',
    apoio: 'Alguns trabalhos da MV Porto. Mais fotos e bastidores no Instagram.',
    link: 'Ver mais no Instagram',
  },
  faq: { h2: 'Perguntas frequentes', apoio: 'Não achou sua dúvida?', link: 'Pergunte no WhatsApp' },
}

export const faqHome: { pergunta: string; resposta: string }[] = [
  {
    pergunta: 'Como funciona o orçamento?',
    resposta:
      'Pelo WhatsApp. Você me conta o caso e, se puder, manda fotos ou documentos. Com isso eu preparo uma proposta com o escopo e o valor, sem compromisso.',
  },
  // A CONFIRMAR (P06): área de atendimento
  { pergunta: 'Em quais cidades vocês atendem?', resposta: respostaArea(site.areaAtendimento) },
  {
    pergunta: 'Vocês atendem pessoa física ou só condomínio e empresa?',
    resposta:
      'Os dois. Atendo síndicos, administradoras, condomínios, empresas, proprietários e investidores, inclusive quem comprou um apartamento na planta ou vai reformar a própria casa.',
  },
  {
    pergunta: 'Quem faz o serviço?',
    resposta:
      'Eu, Vitor Porto, engenheiro civil e perito judicial, ou outro profissional legalmente habilitado, conforme as atribuições de cada serviço.',
  },
  {
    pergunta: 'O que é ART e por que ela importa?',
    resposta:
      'ART é a Anotação de Responsabilidade Técnica, o registro no CREA que identifica o profissional responsável por um serviço de engenharia. Ela mostra que existe um engenheiro respondendo tecnicamente pelo trabalho. É emitida quando aplicável ao serviço.',
  },
]
