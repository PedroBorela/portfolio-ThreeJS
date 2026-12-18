import { MARQUEE } from '../constants/portfolio';
import Marquee from '../components/ui/Marquee';
import { LogoIcon } from '../components/brand/Logo';

// Faixa inclinada entre o topo e a crença: o que entra na oferta de entrada, separado pela logo.
// Itens alternam entre letra cheia e só o contorno, como na versão anterior do site.
const MarqueeBand = () => (
  <div className="relative z-[2] mx-[-4vw] -rotate-2 overflow-hidden bg-pb-contraste py-[clamp(16px,1.8vw,28px)]">
    <Marquee
      items={MARQUEE}
      speed={38}
      renderItem={(text, i, clone) => (
        <span
          key={i}
          aria-hidden={clone || undefined}
          className="flex items-center gap-[0.5em] whitespace-nowrap pr-[0.5em] font-display text-[clamp(34px,4.8vw,76px)] font-extrabold leading-[1.1] tracking-[-0.04em]"
        >
          <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1.5px_rgb(var(--pb-sobre))]' : 'text-pb-sobre'}>{text}</span>
          <LogoIcon className="h-[0.62em] w-[0.62em] flex-none" estrela="rgb(var(--pb-sobre))" />
        </span>
      )}
    />
  </div>
);

export default MarqueeBand;
