// Marcador de dado que falta (spec seção 5). Só existe em desenvolvimento; em produção não renderiza nada.
export function Pendente({ oque, className = '' }: { oque: string; className?: string }) {
  if (process.env.NODE_ENV === 'production') return null
  return (
    <span className={`border border-dashed border-cinza px-3 py-2 text-[13px] text-cinza ${className}`}>
      [A CONFIRMAR: {oque}]
    </span>
  )
}
