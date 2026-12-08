// Trabalhos reais (spec 3.5). Cada imagem leva a etiqueta de mesmo índice (spec 0.6). Padrão (pedido do
// usuário, 2026-12-08): antes e depois, ou duas fotos reais; trabalho só com ilustração 3D não entra.
import type { Foto } from './site.ts'

export type Trabalho = {
  titulo: string
  subtitulo: string
  etiquetas: string[]
  imagens: Foto[]
  link: string
  servicos: string[]
}

// Do mais recente ao mais antigo (pedido do usuário, 2026-12-08), pela data da publicação no
// Instagram: Real Park 2026, Família Bueno out/2023, Marsalla jan/2023.
export const trabalhos: Trabalho[] = [
  {
    titulo: 'Projeto residencial · Condomínio Real Park',
    subtitulo: 'Santa Isabel - SP · Em parceria com a Arq. Maria Isabele · 2026',
    // A CONFIRMAR (P15): é render ("Ilustração 3D do projeto") ou foto ("Foto da obra")?
    etiquetas: [],
    // PROVISÓRIAS (2026-12-08): imagens do post em parceria no Instagram; confirmar com o cliente
    imagens: [
      {
        src: '/provisorias/real-park-1.jpg',
        alt: 'Fachada da casa do projeto residencial no Condomínio Real Park, com garagem, jardim e iluminação externa',
        width: 1371,
        height: 950,
      },
      {
        src: '/provisorias/real-park-2.jpg',
        alt: 'Vista lateral da fachada, com jardim, palmeira e caminho iluminado',
        width: 1371,
        height: 950,
      },
    ],
    link: 'https://www.instagram.com/arq.mariaisabele/p/DgIE4qtliBh/',
    servicos: ['projetos'],
  },
  {
    // A CONFIRMAR (P15): autorização para citar o nome; fotos em alta (antes e depois); cidade
    titulo: 'Restaurante Família Bueno',
    subtitulo: 'Projeto comercial · Antes e depois · 2023',
    // PROVISÓRIAS (2026-12-08): quadros do reel (fachada antes e depois)
    etiquetas: ['Antes', 'Depois'],
    imagens: [
      {
        src: '/provisorias/familia-bueno-antes.jpg',
        alt: 'Fachada do imóvel antes da reforma, com portas de enrolar verdes e portão de ferro antigo',
        width: 784,
        height: 523,
      },
      {
        src: '/provisorias/familia-bueno.jpg',
        alt: 'Fachada do Restaurante Família Bueno depois da reforma, com o letreiro novo e revestimento de tijolinho',
        width: 1080,
        height: 720,
      },
    ],
    link: 'https://www.instagram.com/mv.porto.arq.eng/reel/CyMTVBXp2gv/',
    servicos: ['projetos', 'gerenciamento-e-fiscalizacao-de-obras'],
  },
  {
    // A CONFIRMAR (P15): autorização para citar o nome; fotos do antes e depois; cidade
    titulo: 'Loja Marsalla Cosméticos',
    subtitulo: 'Projeto comercial · Antes e depois · 2023',
    // PROVISÓRIAS (2026-12-08): quadros do reel "antes e depois"
    etiquetas: ['Antes', 'Depois'],
    imagens: [
      {
        src: '/provisorias/marsalla-antes.jpg',
        alt: 'Sala da loja antes da obra, vazia, com fios soltos no teto e cortina na janela',
        width: 784,
        height: 600,
      },
      {
        src: '/provisorias/marsalla-depois.jpg',
        alt: 'A loja depois da obra, com espelhos iluminados, painel ripado de madeira e cadeiras de atendimento',
        width: 784,
        height: 600,
      },
    ],
    link: 'https://www.instagram.com/mv.porto.arq.eng/reel/CnQICGKBWWh/',
    servicos: ['projetos'],
  },
]

export const instagramUrl = 'https://instagram.com/mv.porto.arq.eng'
