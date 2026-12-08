// Vazio ou só espaços conta como pendente (spec 0.8).
export function preenchido(valor: string | null | undefined): valor is string {
  return typeof valor === 'string' && valor.trim() !== ''
}

export function preenchidos<T extends { valor: string }>(linhas: T[]): T[] {
  return linhas.filter((linha) => preenchido(linha.valor))
}
