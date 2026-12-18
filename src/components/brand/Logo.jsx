import { STAR, ORBIT, VIEWBOX } from './logoPaths';

// Ícone "Corte limpo" estático: estrela + órbita verde, com os caminhos do arquivo oficial.
export const LogoIcon = ({ className = '', claro = false, title }) => (
  <svg viewBox={VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
    {title && <title>{title}</title>}
    <path d={STAR} fill={claro ? '#F5F7F2' : 'rgb(var(--pb-texto))'} fillRule="evenodd" />
    <path d={ORBIT} fill="#8CE63C" />
  </svg>
);

// Estrela em traço: o mesmo contorno da estrela, sem preenchimento. Fecha o bordão.
export const EstrelaTraco = ({ className = '', cor = 'currentColor', espessura = 34 }) => (
  <svg viewBox={VIEWBOX} className={className} aria-hidden="true" overflow="visible">
    <path d={STAR} fill="none" stroke={cor} strokeWidth={espessura} strokeLinejoin="round" />
  </svg>
);

// Assinatura: ícone + "pedroborela.dev" em Sora 800, ".dev" em verde legível
export const Assinatura = ({ className = '', iconClass = 'h-7 w-7' }) => (
  <span className={`inline-flex items-center gap-2 font-display font-extrabold tracking-[-0.03em] text-pb-texto ${className}`}>
    <LogoIcon className={`flex-none ${iconClass}`} />
    <span>
      pedroborela<span className="text-pb-verde">.dev</span>
    </span>
  </span>
);

// Bordão do Líder com a estrela em traço no fim
export const Bordao = ({ texto, className = '' }) => (
  <span className={`inline-flex items-center gap-[0.3em] font-destaque ${className}`}>
    {texto}
    <EstrelaTraco className="h-[0.9em] w-[0.9em] flex-none" />
  </span>
);
