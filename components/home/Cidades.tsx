import { site } from '@/content/site'

// Lista de cidades (spec 3.8): só com 3 ou mais cidades confirmadas (P07).
export function Cidades() {
  if (site.cidades.length < 3) return null
  return (
    <div className="contido mt-14">
      <h3 className="rotulo revela text-cinza">Cidades atendidas</h3>
      <ul className="traco mt-4 border-t border-linha">
        {site.cidades.map((c) => (
          <li key={c.cidade} className="revela flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-linha py-4">
            <span className="item">{c.cidade}</span>
            {c.detalhe && <span className="text-sm text-cinza">{c.detalhe}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
