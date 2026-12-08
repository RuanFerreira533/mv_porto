import { site } from '@/content/site'

// Números e Depoimentos (spec 3.6): só aparecem com dado real (P12, P13).
export function Condicionais() {
  const numeros = site.numeros.slice(0, 4)
  const depoimentos = site.depoimentos.slice(0, 3)
  if (!numeros.length && !depoimentos.length) return null
  return (
    <>
      {numeros.length > 0 && (
        <section aria-labelledby="numeros-titulo" className="contido secao">
          <h2 id="numeros-titulo" className="rotulo revela text-cinza">
            Números
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {numeros.map((n) => (
              <div key={n.rotulo} className="revela traco flex flex-col-reverse gap-2 border-t border-linha pt-6">
                <dt className="text-cinza">{n.rotulo}</dt>
                <dd className="h2">{n.valor}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {depoimentos.length > 0 && (
        <section aria-labelledby="depoimentos-titulo" className="contido secao">
          <h2 id="depoimentos-titulo" className="rotulo revela text-cinza">
            Depoimentos
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {depoimentos.map((d) => (
              <figure key={d.nome} className="revela traco border-t border-linha pt-6">
                <blockquote className="item">{d.texto}</blockquote>
                <figcaption className="mt-6 text-cinza">
                  <span className="text-off">{d.nome}</span> · {d.papel}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
