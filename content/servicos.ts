// Textos das 9 páginas de serviço (spec 3.2 e 4.2–4.10), palavra por palavra.
// Onde a spec tem [A CONFIRMAR] no meio da frase, fica só a parte confirmada e o código Pxx em comentário.
import { site, type Foto } from './site.ts'

export type Grupo = 'diagnostico' | 'projetos-obras'

export const grupos: Record<Grupo, string> = {
  diagnostico: 'Diagnóstico e perícias',
  'projetos-obras': 'Projetos e obras',
}

export type Servico = {
  slug: string
  nome: string
  grupo: Grupo
  resumo: string
  h1: string
  abertura: string
  ficha: { paraQuem: string; voceRecebe: string }
  inclui: string[]
  /** Linha logo abaixo da lista "O que inclui" (só Projetos). */
  complemento?: string
  /** Substitui a nota legal padrão (spec 0.7). */
  notaLegal?: string
  etapas: { titulo: string; texto: string }[]
  paraQuemE: string[]
  faq: { pergunta: string; resposta: string }[]
  outros: [string, string]
  mensagem: string
  trabalhosRelacionados: boolean
  /** Imagem logo abaixo do topo. Sem ela o topo fica só tipográfico. */
  foto?: Foto
}

export const notaLegalPadrao =
  'Serviço realizado por engenheiro civil ou outro profissional legalmente habilitado, conforme as atribuições do serviço, com ART quando aplicável.'

// FAQ que depende da área de atendimento (P06): sem a área, manda confirmar pelo WhatsApp.
export function respostaArea(area: string): string {
  return area.trim()
    ? `${area.trim()}. Se o seu imóvel fica em outro lugar, me chama no WhatsApp e a gente vê se é possível.`
    : 'Me chama no WhatsApp com a cidade do imóvel e eu confirmo se atendo.'
}

export const servicos: Servico[] = [
  {
    slug: 'pericia-judicial',
    nome: 'Perícia judicial',
    grupo: 'diagnostico',
    resumo:
      'Perícias judiciais e extrajudiciais e assistência técnica às partes em processos que envolvem imóveis e construções.',
    h1: 'Perícia judicial e assistência técnica',
    abertura:
      'Quando um imóvel vira processo, a decisão depende de uma análise técnica clara. Faço perícias judiciais e extrajudiciais e atuo como assistente técnico das partes em casos que envolvem imóveis e construções.',
    ficha: { paraQuem: 'Advogados, partes de processos e empresas', voceRecebe: 'Laudo pericial ou parecer técnico' },
    inclui: [
      'Perícia judicial em processos que envolvem imóveis, obras e construções.',
      'Assistência técnica à parte: acompanhamento da perícia, elaboração de quesitos e parecer técnico.',
      'Perícia extrajudicial, para negociar, fechar um acordo ou decidir se vale entrar com uma ação.',
      'Vistoria no local, com medições e registro fotográfico.',
      'Análise de documentos, projetos e contratos ligados ao caso.',
      'Laudo ou parecer em linguagem clara, fundamentado nas normas técnicas aplicáveis.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você, ou o seu advogado, me conta o caso e envia os documentos que já tem.' },
      { titulo: 'Proposta', texto: 'Envio por escrito o escopo, o prazo e os honorários.' },
      { titulo: 'Vistoria e análise', texto: 'Visito o local, registro o que for preciso e estudo os documentos do caso.' },
      { titulo: 'Laudo ou parecer', texto: 'Entrego o documento técnico e explico as conclusões para quem vai decidir.' },
    ],
    paraQuemE: [
      'Advogados e escritórios de advocacia',
      'Pessoas e empresas que são parte em um processo',
      'Condomínios e construtoras em disputa sobre uma obra',
      'Quem quer resolver um conflito antes de ir à Justiça',
    ],
    faq: [
      {
        pergunta: 'Qual a diferença entre perito judicial e assistente técnico?',
        resposta:
          'O perito é nomeado pelo juiz e trabalha para o juízo, com imparcialidade. O assistente técnico é contratado por uma das partes para acompanhar a perícia, formular quesitos e apresentar um parecer técnico.',
      },
      {
        pergunta: 'Posso contratar uma perícia antes de entrar com um processo?',
        resposta:
          'Pode. A perícia extrajudicial gera um laudo técnico que ajuda a entender o problema, negociar um acordo ou embasar uma ação, se for o caso.',
      },
      {
        pergunta: 'Em que tipo de caso vocês atuam?',
        // A CONFIRMAR (P22): áreas de perícia em que o Vitor atua
        resposta:
          'Em casos que envolvem imóveis e construções, como vícios construtivos, infiltrações, danos causados por obra vizinha e avaliação do valor de imóveis.',
      },
      {
        pergunta: 'Quanto custa?',
        resposta:
          'Depende do caso: o tipo de imóvel, a quantidade de itens a analisar, os documentos e o prazo. Mande um resumo pelo WhatsApp e eu respondo com uma proposta sem compromisso.',
      },
      { pergunta: 'O trabalho tem ART?', resposta: 'Sim, quando aplicável. A ART registra no CREA quem é o engenheiro responsável pelo trabalho.' },
    ],
    outros: ['laudos-de-engenharia', 'avaliacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e preciso de uma perícia ou assistência técnica.\nTipo de caso:\nCidade do imóvel:\nJá existe processo? (sim/não):',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-pericia.jpg', alt: 'Martelo de juiz e lupa sobre a mesa, ao lado de um livro aberto', width: 729, height: 487 },
  },
  {
    slug: 'laudos-de-engenharia',
    nome: 'Laudos de engenharia',
    grupo: 'diagnostico',
    resumo:
      'Trincas, infiltrações e outros vícios construtivos investigados até a causa, além de laudos de vizinhança e pareceres técnicos.',
    h1: 'Laudos de engenharia',
    abertura:
      'Infiltração que volta depois do reparo, trinca que aumenta, obra ao lado do seu imóvel. O laudo investiga a causa, registra o que foi encontrado e diz o que fazer.',
    ficha: { paraQuem: 'Proprietários, condomínios e empresas', voceRecebe: 'Laudo ou parecer técnico com fotos e recomendações' },
    inclui: [
      'Laudo de vícios construtivos (patologia das construções): trincas, fissuras, infiltrações, umidade e desplacamentos.',
      'Laudo de vizinhança: registro do estado dos imóveis vizinhos antes de uma obra começar.',
      'Pareceres técnicos sobre uma questão específica.',
      'Vistoria no local, com registro fotográfico.',
      'Indicação das causas prováveis e recomendações de correção, por ordem de prioridade.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você me conta o problema pelo WhatsApp. Fotos e vídeos ajudam a preparar o orçamento.' },
      { titulo: 'Vistoria', texto: 'Vou ao imóvel para examinar, medir e registrar.' },
      { titulo: 'Análise', texto: 'Investigo as causas e confiro as normas técnicas aplicáveis.' },
      { titulo: 'Laudo e explicação', texto: 'Entrego o laudo e explico o que encontrei e o que fazer a partir dali.' },
    ],
    paraQuemE: [
      'Proprietários com trinca, infiltração ou outro defeito no imóvel',
      'Síndicos e administradoras',
      'Quem vai fazer uma obra ao lado de vizinhos',
      'Construtoras e empresas',
      'Advogados que precisam de um documento técnico',
    ],
    faq: [
      {
        pergunta: 'Qual a diferença entre laudo e parecer técnico?',
        resposta:
          'O laudo é o documento completo: vistoria, análise e conclusão sobre o problema. O parecer é a opinião técnica sobre uma questão específica, muitas vezes a partir de documentos.',
      },
      {
        pergunta: 'Quando fazer um laudo de vizinhança?',
        resposta:
          'Antes de a obra começar. Ele registra como estão os imóveis vizinhos; se aparecer algum dano depois, existe um registro técnico para comparar.',
      },
      {
        pergunta: 'Posso mandar fotos antes?',
        resposta:
          'Pode e ajuda. Fotos e vídeos pelo WhatsApp servem para entender o caso e preparar o orçamento. O laudo em si depende da vistoria no local.',
      },
      {
        pergunta: 'O laudo serve para um processo?',
        resposta:
          'Ele é um documento técnico que pode ser usado numa negociação ou num processo. Se o caso já está na Justiça, veja também a perícia judicial e a assistência técnica.',
      },
      {
        pergunta: 'Quanto tempo leva?',
        resposta: 'O prazo é combinado na proposta, de acordo com o tamanho do imóvel e a quantidade de itens a analisar.',
      },
    ],
    outros: ['pericia-judicial', 'inspecao-predial'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e preciso de um laudo de engenharia.\nO que está acontecendo:\nCidade/bairro do imóvel:\n(Se puder, mando fotos em seguida.)',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-laudos.jpg', alt: 'Profissional de colete anotando numa prancheta em frente a uma obra', width: 800, height: 533 },
  },
  {
    slug: 'inspecao-predial',
    nome: 'Inspeção predial',
    grupo: 'diagnostico',
    resumo:
      'O estado real do prédio, com inspeção de fachada por drone, para o síndico priorizar reparos e planejar a manutenção.',
    h1: 'Inspeção predial e de fachada com drone',
    abertura:
      'Para o síndico, conhecer o estado real do prédio é o primeiro passo para priorizar reparos, planejar a manutenção e apresentar as necessidades ao conselho e aos condôminos.',
    ficha: { paraQuem: 'Síndicos, administradoras e condomínios', voceRecebe: 'Relatório com fotos, anomalias e prioridades' },
    inclui: [
      'Vistoria das áreas comuns e dos elementos construtivos aparentes do edifício.',
      'Inspeção de fachada com drone: mapeamento visual de fissuras, trincas e desplacamentos, inclusive em áreas de difícil acesso.',
      'Registro fotográfico das anomalias encontradas.',
      // A CONFIRMAR (P21): citar a ABNT NBR 16747, se o Vitor trabalhar com ela
      'Relatório com as prioridades de reparo e de manutenção.',
      'Base técnica para o síndico apresentar as decisões ao conselho e aos condôminos.',
    ],
    etapas: [
      {
        titulo: 'Conversa',
        texto: 'Você me envia o nome e o endereço do edifício e diz se quer a inspeção completa ou só a fachada.',
      },
      { titulo: 'Proposta', texto: 'Envio escopo, prazo e valor.' },
      { titulo: 'Vistoria e voo do drone', texto: 'Agendado com a administração, para não atrapalhar a rotina do prédio.' },
      { titulo: 'Relatório e conversa', texto: 'Entrego o relatório e explico as prioridades com você.' },
    ],
    paraQuemE: [
      'Síndicos e síndicos profissionais',
      'Administradoras de condomínio',
      'Conselhos de condomínio',
      'Empresas com imóveis próprios',
    ],
    faq: [
      {
        pergunta: 'Para que serve a inspeção predial?',
        resposta:
          'Para conhecer o estado de conservação do edifício, encontrar problemas antes que se agravem e planejar a manutenção com base técnica.',
      },
      {
        pergunta: 'Por que usar drone na fachada?',
        resposta:
          'O drone alcança áreas de difícil acesso e gera imagens para mapear fissuras, trincas e desplacamentos. Isso ajuda a decidir onde é preciso uma verificação mais de perto.',
      },
      {
        pergunta: 'O que preciso enviar para pedir orçamento?',
        resposta:
          'O nome e o endereço do edifício, quantos pavimentos ou torres ele tem e se a inspeção é completa ou só da fachada.',
      },
      {
        pergunta: 'Vocês também fazem os reparos?',
        // A CONFIRMAR (P18): se a MV Porto também executa os reparos
        resposta:
          'A inspeção diz o que fazer e em que ordem. Na execução, posso acompanhar e fiscalizar a empresa contratada pelo condomínio (veja Gerenciamento e fiscalização de obras).',
      },
    ],
    outros: ['consultoria-tecnica', 'gerenciamento-e-fiscalizacao-de-obras'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero um orçamento de inspeção predial.\nNome do edifício:\nEndereço:\nInspeção completa ou só a fachada com drone?',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-inspecao.jpg', alt: 'Engenheiro de capacete operando um drone na inspeção da fachada de um prédio', width: 700, height: 497 },
  },
  {
    slug: 'vistoria-apartamento-na-planta',
    nome: 'Vistoria de apartamento na planta',
    grupo: 'diagnostico',
    resumo: 'Vistoria técnica do apartamento novo antes de você receber as chaves.',
    h1: 'Vistoria de apartamento na planta',
    abertura:
      'Comprou um apartamento na planta? Antes de receber as chaves, conte com um engenheiro civil para fazer a vistoria técnica do seu imóvel.',
    // A CONFIRMAR (P19): formato do relatório
    ficha: { paraQuem: 'Quem vai receber um imóvel novo', voceRecebe: 'Registro das irregularidades encontradas' },
    inclui: [
      'Verificação de acabamentos e revestimentos.',
      'Identificação de possíveis vícios construtivos.',
      'Conferência de portas, janelas, instalações e demais itens aparentes.',
      'Registro de eventuais irregularidades encontradas, para você encaminhar à construtora.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você me avisa a data da vistoria de entrega marcada pela construtora.' },
      { titulo: 'Orçamento', texto: 'Combinamos o valor e o horário.' },
      // A CONFIRMAR (P19): se acompanha a vistoria marcada pela construtora
      { titulo: 'Vistoria', texto: 'Confiro o apartamento item por item.' },
      { titulo: 'Registro', texto: 'Você recebe o registro das irregularidades para pedir as correções.' },
    ],
    paraQuemE: [
      'Quem comprou apartamento na planta',
      'Investidores que recebem unidades novas',
      'Quem vai receber as chaves e quer conferir antes de assinar',
    ],
    faq: [
      {
        pergunta: 'Quando devo agendar a vistoria?',
        resposta:
          'Assim que a construtora marcar a vistoria de entrega, de preferência antes de assinar o termo de recebimento das chaves.',
      },
      {
        pergunta: 'Preciso estar presente?',
        resposta: 'É recomendável: você acompanha o que for apontado e tira as dúvidas na hora.',
      },
      {
        pergunta: 'E se aparecerem problemas?',
        resposta: 'Os itens ficam registrados para você pedir as correções à construtora.',
      },
      {
        pergunta: 'Quanto custa?',
        // A CONFIRMAR (P20): mostrar faixa de preço ou não
        resposta:
          'Depende da metragem e da localização do imóvel. Me chama no WhatsApp para um orçamento sem compromisso.',
      },
    ],
    outros: ['laudos-de-engenharia', 'avaliacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero um orçamento de vistoria de apartamento na planta.\nCidade/bairro do imóvel:\nMetragem aproximada:\nData da vistoria de entrega (se já tiver):',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-vistoria-planta.jpg', alt: 'Planta de um apartamento sendo mostrada e conferida sobre a mesa', width: 1000, height: 750 },
  },
  {
    slug: 'avaliacao-de-imoveis',
    nome: 'Avaliação de imóveis',
    grupo: 'diagnostico',
    resumo: 'O valor do imóvel calculado com método técnico, para comprar, vender, partilhar ou levar a um processo.',
    h1: 'Avaliação de imóveis',
    abertura:
      'Quanto vale um imóvel? Para comprar, vender, partilhar ou levar a um processo, a resposta precisa de método técnico e de fundamentação.',
    ficha: {
      paraQuem: 'Proprietários, herdeiros, advogados e investidores',
      voceRecebe: 'Laudo de avaliação com o valor e a fundamentação',
    },
    inclui: [
      'Vistoria do imóvel.',
      'Pesquisa de mercado com imóveis comparáveis da região.',
      'Análise das características: área, estado de conservação e localização.',
      // A CONFIRMAR (P21): citar a ABNT NBR 14653
      'Laudo de avaliação com o valor e a fundamentação técnica.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você me conta o tipo de imóvel, onde fica e para que precisa da avaliação.' },
      { titulo: 'Proposta', texto: 'Envio escopo, prazo e valor.' },
      { titulo: 'Vistoria e pesquisa', texto: 'Visito o imóvel e levanto os dados de mercado.' },
      { titulo: 'Laudo', texto: 'Entrego o laudo e explico como cheguei ao valor.' },
    ],
    paraQuemE: [
      'Quem vai comprar ou vender',
      'Herdeiros e casais em partilha de bens',
      'Advogados e partes de processos',
      'Empresas e investidores',
    ],
    faq: [
      {
        pergunta: 'Para que serve o laudo de avaliação?',
        resposta:
          'Para embasar decisões e negociações: compra e venda, partilha em inventário ou divórcio e processos judiciais, entre outras.',
      },
      {
        pergunta: 'Que documentos preciso ter?',
        resposta: 'Ajuda ter a matrícula, o IPTU e as plantas, se houver. Eu digo o que é necessário para o seu caso.',
      },
      {
        pergunta: 'O laudo serve para processo judicial?',
        resposta:
          'É um documento técnico que pode ser usado no processo. Se já houver perícia em andamento, veja também a assistência técnica.',
      },
      {
        pergunta: 'Quanto tempo leva?',
        resposta: 'O prazo é combinado na proposta, conforme o tipo de imóvel e a finalidade.',
      },
    ],
    outros: ['pericia-judicial', 'regularizacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero um orçamento de avaliação de imóvel.\nTipo de imóvel:\nCidade/bairro:\nPara que precisa (compra, venda, partilha, processo...):',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-avaliacao.jpg', alt: 'Miniatura de casa sobre uma calculadora', width: 960, height: 542 },
  },
  {
    slug: 'projetos',
    nome: 'Projetos',
    grupo: 'projetos-obras',
    resumo:
      'Projeto arquitetônico, maquete eletrônica 3D, hidráulico e elétrico, com detalhamento técnico e em conformidade com as normas.',
    h1: 'Projetos de arquitetura e engenharia',
    abertura:
      'Projetos que transformam ideias em realidade: soluções completas, com técnica, precisão e criatividade para cada detalhe do seu espaço.',
    ficha: { paraQuem: 'Casas, apartamentos, comércios e condomínios', voceRecebe: 'Projetos detalhados e maquete 3D' },
    inclui: [
      'Projeto arquitetônico: funcionalidade, estética e personalização para cada projeto.',
      'Maquete eletrônica 3D: visualize cada detalhe antes da execução, com realismo e precisão.',
      'Projeto hidráulico: soluções eficientes e seguras para o seu projeto.',
      'Projeto elétrico: instalações inteligentes, seguras e em conformidade com as normas.',
      // A CONFIRMAR (P17): projeto estrutural entra na lista?
    ],
    complemento:
      'Projetos seguros e em conformidade com as normas · Detalhamento técnico e preciso · Otimização de tempo e redução de custos · Atendimento personalizado e acompanhamento.',
    // A CONFIRMAR (P10): papel da Arq. Maria Isabele
    notaLegal:
      'Cada projeto é assinado por profissional legalmente habilitado para aquela disciplina, com ART ou RRT.',
    // A CONFIRMAR (P25): etapas do projeto como o Vitor faz
    etapas: [
      { titulo: 'Conversa', texto: 'Você me conta o que quer construir ou reformar, o orçamento e o prazo.' },
      { titulo: 'Estudo', texto: 'Primeira proposta de solução para o espaço.' },
      { titulo: 'Maquete 3D e ajustes', texto: 'Você vê o resultado antes da obra e a gente ajusta o que for preciso.' },
      { titulo: 'Projeto final', texto: 'Arquitetônico detalhado e projetos complementares, prontos para a obra.' },
    ],
    paraQuemE: [
      'Quem vai construir a casa',
      'Quem vai reformar o apartamento',
      'Comércios que vão abrir ou reformar',
      'Condomínios e empreendimentos residenciais',
    ],
    faq: [
      {
        pergunta: 'Vocês fazem só o projeto ou também acompanham a obra?',
        resposta:
          'Os dois. Depois do projeto, posso acompanhar e fiscalizar a execução (veja Gerenciamento e fiscalização de obras).',
      },
      {
        pergunta: 'Para que serve a maquete 3D?',
        resposta:
          'Para ver os espaços, os materiais e a luz antes de construir e ajustar o que for preciso antes de gastar com a obra.',
      },
      {
        pergunta: 'Preciso de projeto para uma reforma?',
        resposta:
          'Reformas que mexem em estrutura, instalações ou fachada pedem projeto e responsável técnico. Se a reforma também precisa de aprovação, veja Regularização de imóveis.',
      },
      {
        pergunta: 'Quem assina os projetos?',
        resposta: 'Profissional legalmente habilitado para cada disciplina, com ART ou RRT.',
      },
    ],
    outros: ['gerenciamento-e-fiscalizacao-de-obras', 'regularizacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero um orçamento de projeto.\nTipo de projeto (arquitetônico, 3D, hidráulico, elétrico):\nCasa, apartamento ou comércio?\nCidade/bairro:',
    trabalhosRelacionados: true,
    // PROVISÓRIA (2026-12-08): recorte de post do Instagram; trocar por foto real do serviço
    foto: { src: '/provisorias/real-park-1.jpg', alt: 'Fachada da casa do projeto residencial no Condomínio Real Park, com garagem, jardim e iluminação externa', width: 1371, height: 950 },
  },
  {
    slug: 'gerenciamento-e-fiscalizacao-de-obras',
    nome: 'Gerenciamento e fiscalização de obras',
    grupo: 'projetos-obras',
    resumo: 'Planejamento, fiscalização e acompanhamento técnico de obras e reformas, do início à entrega.',
    h1: 'Gerenciamento e fiscalização de obras',
    abertura:
      'Vai construir ou reformar? Ter um responsável técnico acompanhando a obra traz mais segurança, menos retrabalho e menos gasto desnecessário.',
    ficha: {
      paraQuem: 'Proprietários, condomínios e empresas',
      voceRecebe: 'Acompanhamento técnico com visitas e relatórios',
    },
    inclui: [
      'Gerenciamento da obra: planejamento, cronograma e coordenação.',
      'Fiscalização dos serviços da construtora ou do empreiteiro contratado.',
      'Acompanhamento técnico com visitas e relatórios.',
      'Gestão de reformas em casas, apartamentos e condomínios.',
      'Aprovação e acompanhamento de reformas no condomínio.',
      'Responsabilidade técnica com ART, quando aplicável.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você me conta o que vai ser feito e em que fase está.' },
      { titulo: 'Visita e escopo', texto: 'Vejo o local e o que já foi contratado.' },
      { titulo: 'Proposta', texto: 'Envio o escopo do acompanhamento, a frequência das visitas e o valor.' },
      { titulo: 'Acompanhamento', texto: 'Visitas, relatórios e orientação até a entrega.' },
    ],
    paraQuemE: [
      'Quem vai construir ou reformar e quer alguém de confiança na obra',
      'Condomínios com obras nas áreas comuns',
      'Síndicos que precisam aprovar reformas das unidades',
      'Empresas e investidores',
    ],
    faq: [
      {
        pergunta: 'Qual a diferença entre gerenciar e fiscalizar?',
        resposta:
          'Gerenciar é planejar e coordenar a obra. Fiscalizar é verificar se o que foi contratado está sendo executado como deveria.',
      },
      {
        pergunta: 'Preciso de responsável técnico para reformar um apartamento?',
        // A CONFIRMAR (P21): citar a ABNT NBR 16280
        resposta:
          'Em condomínio, reformas que mexem em estrutura, instalações ou vedações costumam exigir um plano de reforma assinado por profissional habilitado.',
      },
      // A CONFIRMAR (P18): "Vocês executam a obra?" só entra quando houver resposta (executa obras ou só gerencia e fiscaliza)
      {
        pergunta: 'O que é ART?',
        resposta: 'É a Anotação de Responsabilidade Técnica, o registro no CREA que identifica o engenheiro responsável pelo serviço.',
      },
      {
        pergunta: 'A obra já começou. Ainda dá tempo?',
        resposta: 'Dá. O acompanhamento pode começar em qualquer fase; quanto antes, mais problemas dá para evitar.',
      },
    ],
    outros: ['projetos', 'regularizacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero conversar sobre o acompanhamento de uma obra ou reforma.\nTipo de obra:\nCidade/bairro:\nA obra já começou? (sim/não):',
    trabalhosRelacionados: true,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-gerenciamento.jpg', alt: 'Equipe em volta de uma mesa com plantas, capacete e cronogramas da obra', width: 800, height: 449 },
  },
  {
    slug: 'regularizacao-de-imoveis',
    nome: 'Regularização de imóveis',
    grupo: 'projetos-obras',
    resumo: 'Regularização e aprovação de imóveis e reformas, para colocar a documentação em ordem.',
    h1: 'Regularização de imóveis',
    abertura:
      'Imóvel ou reforma sem a documentação em dia traz risco de multa e embargo e dificulta a venda. A regularização coloca tudo em ordem, com responsável técnico.',
    ficha: {
      paraQuem: 'Proprietários, comércios e condomínios',
      voceRecebe: 'Projeto, protocolo e acompanhamento do processo',
    },
    inclui: [
      'Levantamento do imóvel e da documentação existente.',
      // A CONFIRMAR (P23): em quais prefeituras e que tipos de processo
      'Projeto para regularização ou aprovação.',
      'Aprovação de reformas.',
      'Acompanhamento do processo até a conclusão.',
      'ART ou RRT, quando aplicável.',
    ],
    etapas: [
      {
        titulo: 'Conversa e documentos',
        texto: 'Você me conta a situação e envia o que tiver: matrícula, IPTU, plantas antigas.',
      },
      { titulo: 'Vistoria e levantamento', texto: 'Confiro o imóvel como ele é hoje.' },
      { titulo: 'Projeto e protocolo', texto: 'Preparo a documentação técnica e dou entrada no processo.' },
      { titulo: 'Acompanhamento', texto: 'Acompanho o processo até a conclusão e mantenho você informado.' },
    ],
    paraQuemE: [
      'Quem construiu ou ampliou sem aprovação',
      'Quem vai vender e precisa da documentação em ordem',
      'Comércios que precisam regularizar o imóvel',
      'Quem vai reformar e precisa aprovar a reforma',
    ],
    faq: [
      {
        pergunta: 'Por que regularizar?',
        resposta: 'Para evitar multas e embargos, dar segurança a quem usa o imóvel e facilitar uma venda no futuro.',
      },
      {
        pergunta: 'Quanto tempo demora?',
        resposta:
          'Depende muito da prefeitura e da situação do imóvel. Na proposta eu explico as etapas e o que influencia o prazo.',
      },
      {
        pergunta: 'Que documentos preciso ter?',
        resposta: 'Matrícula, IPTU e plantas antigas, se houver. Se faltar algo, eu indico o caminho.',
      },
      // A CONFIRMAR (P06, P23): área de atendimento e prefeituras
      { pergunta: 'Atendem em qual cidade?', resposta: respostaArea(site.areaAtendimento) },
    ],
    outros: ['projetos', 'avaliacao-de-imoveis'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero regularizar um imóvel.\nTipo de imóvel:\nCidade/bairro:\nO que precisa regularizar (construção, ampliação, reforma):',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-regularizacao.jpg', alt: 'Casa com um escudo azul de aprovação na frente', width: 1600, height: 900 },
  },
  {
    slug: 'consultoria-tecnica',
    nome: 'Consultoria técnica',
    grupo: 'projetos-obras',
    resumo: 'Orientação técnica para condomínios, síndicos e proprietários decidirem com segurança.',
    h1: 'Consultoria técnica para condomínios',
    abertura:
      'Antes de aprovar um orçamento, contratar uma empresa ou decidir uma obra, vale ouvir um engenheiro. Eu analiso, explico com clareza e ajudo você a decidir. Para condomínios, síndicos e proprietários.',
    ficha: {
      paraQuem: 'Condomínios, síndicos, administradoras e proprietários',
      voceRecebe: 'Orientação técnica clara para decidir',
    },
    // A CONFIRMAR (P24): escopo da consultoria
    inclui: [
      'Vistorias técnicas pontuais.',
      'Orientação técnica sobre obras e manutenções do condomínio.',
      'Análise técnica de orçamentos e propostas de empresas.',
      'Apoio para o planejamento da manutenção.',
      'Base técnica para o síndico explicar as decisões ao conselho e aos condôminos.',
    ],
    etapas: [
      { titulo: 'Conversa', texto: 'Você me conta a dúvida ou a decisão que precisa tomar.' },
      { titulo: 'Diagnóstico', texto: 'Vejo o local e os documentos, se for preciso.' },
      { titulo: 'Orientação', texto: 'Explico o que encontrei, as opções e os riscos de cada uma.' },
      { titulo: 'Acompanhamento', texto: 'Se fizer sentido, sigo junto na execução.' },
    ],
    paraQuemE: [
      'Síndicos e síndicos profissionais',
      'Administradoras de condomínio',
      'Conselhos de condomínio',
      'Proprietários diante de uma decisão técnica',
    ],
    faq: [
      {
        pergunta: 'Consultoria é a mesma coisa que laudo?',
        resposta:
          'Não. A consultoria é orientação para decidir. O laudo é um documento técnico formal sobre um problema específico. Às vezes a consultoria mostra que é preciso um laudo.',
      },
      {
        pergunta: 'A consultoria é pontual ou contínua?',
        // A CONFIRMAR (P24): se oferece acompanhamento mensal
        resposta: 'Pode ser para uma questão específica.',
      },
      { pergunta: 'Vocês atendem administradoras?', resposta: 'Sim. Atendo síndicos, administradoras e conselhos.' },
      { pergunta: 'Como começo?', resposta: 'Me chama no WhatsApp com o assunto e o endereço do condomínio.' },
    ],
    outros: ['inspecao-predial', 'gerenciamento-e-fiscalizacao-de-obras'],
    mensagem:
      'Olá, Vitor! Vim pelo site da MV Porto e quero conversar sobre consultoria técnica.\nSou: síndico / administradora / proprietário\nAssunto:\nCidade/bairro:',
    trabalhosRelacionados: false,
    // PROVISÓRIA (2026-12-08): imagem ilustrativa enviada pelo usuário; confirmar licença de uso
    foto: { src: '/provisorias/servico-consultoria.jpg', alt: 'Dois engenheiros de capacete analisando uma planta na obra', width: 900, height: 506 },
  },
]

export function servicoPorSlug(slug: string): Servico | undefined {
  return servicos.find((s) => s.slug === slug)
}
