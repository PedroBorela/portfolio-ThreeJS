// Fundo fixo: só a estrela grande em tom sobre tom, sangrando no canto (elemento do kit: --pb-marca-sombra).
import { STAR, VIEWBOX } from '../brand/logoPaths';

const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <svg viewBox={VIEWBOX} className="absolute -bottom-[28vw] -left-[22vw] h-[64vw] w-[64vw] opacity-70">
      <path d={STAR} fill="rgb(var(--pb-sombra))" fillRule="evenodd" />
    </svg>
  </div>
);

export default Background;
