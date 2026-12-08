import { Fragment, type CSSProperties } from 'react'

// Texto em máscaras (.mascara > .peca, globals.css) para subir palavra a palavra ou letra a letra.
// --i é a ordem: palavra (ou letra, com `letras`); nos títulos revelados no scroll o JS troca pela linha.
export function Palavras({ texto, letras = false }: { texto: string; letras?: boolean }) {
  let n = 0
  return texto.split(' ').map((palavra, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {letras ? (
        <span className="mascara">
          {[...palavra].map((l, j) => (
            <span key={j} className="peca" style={{ '--i': n++ } as CSSProperties}>
              {l}
            </span>
          ))}
        </span>
      ) : (
        <span className="mascara" style={{ '--i': i } as CSSProperties}>
          <span className="peca">{palavra}</span>
        </span>
      )}
    </Fragment>
  ))
}
