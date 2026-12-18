import { MARQUEE } from '../constants/portfolio';
import Marquee from '../components/ui/Marquee';
import { LogoIcon } from '../components/brand/Logo';

// Faixa inclinada entre o topo e a crença: o que entra na oferta de entrada, separado pela logo.
const MarqueeBand = () => (
  <div className="relative z-[2] mx-[-4vw] -rotate-[1.5deg] overflow-hidden bg-pb-contraste py-[13px]">
    <Marquee
      items={MARQUEE}
      speed={30}
      renderItem={(text, i, clone) => (
        <span
          key={i}
          aria-hidden={clone || undefined}
          className="flex items-center gap-7 whitespace-nowrap pr-7 font-display text-[clamp(18px,2.2vw,30px)] font-extrabold tracking-[-0.03em] text-pb-sobre"
        >
          {text}
          <LogoIcon className="h-[0.9em] w-[0.9em] flex-none" estrela="rgb(var(--pb-sobre))" />
        </span>
      )}
    />
  </div>
);

export default MarqueeBand;
