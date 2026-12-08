import { whatsappLink } from '@/lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

// Hover dos botões cheios: um preenchimento sobe de baixo (::before) e sai por cima, o texto inverte
// e o ícone dá um giro curto. Só cores do tema, então inverte junto na seção clara.
const preenche =
  'group relative isolate overflow-hidden transition-colors duration-500 ease-saida before:absolute before:inset-0 before:-z-10 before:origin-top before:scale-y-0 before:transition-transform before:duration-500 before:ease-saida hover:before:origin-bottom hover:before:scale-y-100 motion-reduce:before:transition-none'

const estilos = {
  primario: `${preenche} h-[52px] justify-center gap-3 rounded-[2px] border border-off bg-off px-6 font-medium text-carvao before:bg-carvao hover:text-off`,
  secundario: `${preenche} h-10 gap-2 rounded-[2px] border border-off/60 px-4 text-[15px] before:bg-off hover:border-off hover:text-carvao`,
  texto: 'gap-2 underline decoration-off/30 underline-offset-4 transition-colors hover:decoration-off',
}

export function BotaoWhatsApp({
  mensagem,
  rotulo,
  variante = 'primario',
  id,
  className = '',
  ref,
}: {
  mensagem: string
  rotulo: string
  variante?: 'primario' | 'secundario' | 'texto'
  id?: string
  className?: string
  ref?: React.Ref<HTMLAnchorElement>
}) {
  return (
    <a
      id={id}
      ref={ref}
      href={whatsappLink(mensagem)}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center ${estilos[variante]} ${className}`}
    >
      {variante !== 'texto' && (
        <WhatsAppIcon
          className={`${variante === 'primario' ? 'size-5' : 'size-4'} transition-transform duration-500 ease-saida group-hover:-rotate-12 motion-reduce:transition-none`}
        />
      )}
      {rotulo}
    </a>
  )
}
