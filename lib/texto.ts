// Corta em até `max` caracteres sem quebrar palavra (description das páginas de serviço).
export function cortar(texto: string, max: number): string {
  if (texto.length <= max) return texto
  const corte = texto.slice(0, max).lastIndexOf(' ')
  return `${texto.slice(0, corte).replace(/[\s,.;:]+$/, '')}…`
}
