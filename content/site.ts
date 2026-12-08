// Dados da empresa e todas as pendências da spec (seção 5).
// Campo vazio ('' / null / []) = pendente: em produção o item some (spec 0.8).

export type Foto = { src: string; alt: string; width: number; height: number }

type Site = {
  nome: string
  responsavel: string
  whatsapp: string
  telefone: string
  instagram: string
  mensagemHome: string
  crea: string
  cnpj: string
  areaAtendimento: string
  endereco: string
  horario: string
  formacao: string
  especializacao: string
  cadastrosPericia: string
  associacoes: string
  fundoTopo: Foto | null
  fotoHero: Foto | null
  fotoSobre: Foto | null
  logo: Foto | null
  parceria: { nome: string; papel: string; foto: Foto | null } | null
  cidades: { cidade: string; detalhe: string }[]
  numeros: { valor: string; rotulo: string }[]
  depoimentos: { texto: string; nome: string; papel: string }[]
}

export const site: Site = {
  nome: 'MV Porto Arquitetura & Engenharia',
  responsavel: 'Eng. Vitor B. Moura Porto',
  whatsapp: '5511995417795',
  telefone: '(11) 99541-7795',
  instagram: 'mv.porto.arq.eng',
  mensagemHome: 'Olá, Vitor! Vim pelo site da MV Porto e gostaria de um orçamento.',

  crea: '', // P04: nº do CREA-SP
  cnpj: '', // P05: CNPJ
  areaAtendimento: '', // P06: "São Paulo e região" ou "todo o estado de São Paulo"
  endereco: '', // P08: "Av. Brigadeiro Faria Lima, São Paulo - SP" pode aparecer? com qual número?
  horario: '', // P09: horário completo da semana
  formacao: '', // P11: instituição e ano (a linha mostra "Engenharia civil · {formacao}")
  especializacao: '', // P11: pós ou cursos em perícias e avaliações
  cadastrosPericia: '', // P11: tribunais ou cadastros em que atua como perito
  associacoes: '', // P11: IBAPE ou outras

  // P01b: foto de obra/arquitetura em alta, horizontal, 2400 px ou mais, para o fundo do topo da home
  // PROVISÓRIA (2026-12-08): fachada do Real Park (post em parceria no Instagram), 1371 px
  fundoTopo: {
    src: '/provisorias/real-park-1.jpg',
    alt: 'Fachada de uma casa do projeto residencial no Condomínio Real Park, ao entardecer',
    width: 1371,
    height: 950,
  },
  // PROVISÓRIAS (2026-12-08): recortes de posts do Instagram do Vitor, em baixa resolução.
  // Trocar pelas fotos em alta do cliente e apagar public/provisorias/.
  // P01: foto do Vitor em alta, vertical, meio corpo, 2000 px ou mais
  fotoHero: {
    src: '/provisorias/vitor-topo.jpg',
    alt: 'Eng. Vitor B. Moura Porto, engenheiro civil e perito judicial, de terno, em frente a um edifício',
    width: 630,
    height: 705,
  },
  // P02: segunda foto do Vitor, de preferência em campo
  fotoSobre: {
    src: '/provisorias/vitor-sobre.jpg',
    alt: 'Vitor Porto sorrindo, de terno azul, em frente a um edifício envidraçado',
    width: 496,
    height: 605,
  },
  // logo branca enviada pelo usuário (2026-12-08), PNG recortado; em SVG ficaria mais nítida (P03)
  logo: { src: '/logo-mv-porto.png', alt: 'MV Porto Arquitetura & Engenharia', width: 556, height: 140 },

  parceria: null, // P10: { nome: 'Arq. Maria Isabele', papel: '<papel e nº do CAU>', foto }

  // P07: outras cidades atendidas. A lista só aparece com 3 ou mais.
  cidades: [
    { cidade: 'São Paulo', detalhe: '' },
    { cidade: 'Santa Isabel', detalhe: 'Projeto residencial Condomínio Real Park' },
  ],
  numeros: [], // P12: números reais (até 4)
  depoimentos: [], // P13: depoimentos reais com autorização (até 3)
}
