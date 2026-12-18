import { MARQUEE } from '../constants/portfolio';
import Marquee from '../components/ui/Marquee';
import { EstrelaTraco } from '../components/brand/Logo';

// Faixa inclinada entre o topo e a crença: o que entra na oferta de entrada, separado pela estrela em traço.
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
          <EstrelaTraco className="h-[0.8em] w-[0.8em] text-pb-inv" espessura={40} />
        </span>
      )}
    />
  </div>
);

export default MarqueeBand;
