import { MARQUEE } from '../constants/portfolio';
import Marquee from '../components/ui/Marquee';
import { LogoIcon } from '../components/brand/Logo';

// Faixa inclinada entre o topo e a crença: o que entra na oferta de entrada, separado pela logo.
// Itens alternam entre o claro e o verde vivo. Contorno (text-stroke) não: a Sora é variável e o
// traço mostra as sobreposições internas das letras, que ficam quebradas no celular.
const MarqueeBand = () => (
  <div className="relative z-[2] mx-[-4vw] -rotate-2 overflow-hidden bg-pb-contraste py-[clamp(16px,1.6vw,24px)]">
    <Marquee
      items={MARQUEE}
      speed={38}
      renderItem={(text, i, clone) => (
        <span
          key={i}
          aria-hidden={clone || undefined}
          className="flex items-center gap-[0.5em] whitespace-nowrap pr-[0.5em] font-display text-[clamp(32px,4.4vw,68px)] font-extrabold leading-[1.1] tracking-[-0.04em]"
        >
          <span className={i % 2 ? "text-pb-slime [[data-tema='escuro']_&]:text-[#1C7A33]" : 'text-pb-sobre'}>{text}</span>
          <LogoIcon className="h-[0.62em] w-[0.62em] flex-none" estrela="rgb(var(--pb-sobre))" />
        </span>
      )}
    />
  </div>
);

export default MarqueeBand;
