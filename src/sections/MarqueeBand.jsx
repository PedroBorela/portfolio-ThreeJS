import { MARQUEE } from '../constants/portfolio';
import Marquee from '../components/ui/Marquee';
import { EstrelaTraco } from '../components/brand/Logo';

// Faixa inclinada entre o topo e a crença: o que entra na oferta de entrada, separado pela estrela em traço.
const MarqueeBand = () => (
  <div className="relative z-[2] mx-[-4vw] -rotate-2 overflow-hidden bg-pb-contraste py-[20px]">
    <Marquee
      items={MARQUEE}
      speed={36}
      renderItem={(text, i, clone) => (
        <span
          key={i}
          aria-hidden={clone || undefined}
          className="flex items-center gap-8 whitespace-nowrap pr-8 font-display text-[clamp(24px,3.4vw,46px)] font-extrabold tracking-[-0.03em] text-pb-sobre"
        >
          {text}
          <EstrelaTraco className="h-[0.8em] w-[0.8em] text-pb-inv" espessura={40} />
        </span>
      )}
    />
  </div>
);

export default MarqueeBand;
