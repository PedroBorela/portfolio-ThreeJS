import { STAR, ORBIT, VIEWBOX } from './logoPaths';

// Ícone "Corte limpo" estático, sempre completo: estrela + órbita verde, com os caminhos do arquivo oficial.
// `estrela` troca só a cor da estrela (ex.: sobre a faixa de contraste); a órbita é sempre #8CE63C.
export const LogoIcon = ({ className = '', claro = false, estrela, title }) => (
  <svg viewBox={VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} overflow="visible">
    {title && <title>{title}</title>}
    <path d={STAR} fill={estrela ?? (claro ? '#F5F7F2' : 'rgb(var(--pb-texto))')} fillRule="evenodd" />
    <path d={ORBIT} fill="#8CE63C" />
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

// Bordão do Líder fechado pela logo completa
export const Bordao = ({ texto, className = '' }) => (
  <span className={`inline-flex items-center gap-[0.3em] font-destaque ${className}`}>
    {texto}
    <LogoIcon className="h-[0.9em] w-[0.9em] flex-none" estrela="currentColor" />
  </span>
);
