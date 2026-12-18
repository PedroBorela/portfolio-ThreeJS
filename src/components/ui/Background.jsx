// Fundo fixo: a grade de 4 colunas em linha bem clara e a estrela grande em tom sobre tom,
// sangrando no canto (elemento do kit: --pb-marca-sombra).
import { STAR, VIEWBOX } from '../brand/logoPaths';

const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <svg viewBox={VIEWBOX} className="absolute -bottom-[28vw] -left-[22vw] h-[64vw] w-[64vw] opacity-45">
      <path d={STAR} fill="#E3E8DF" fillRule="evenodd" />
    </svg>
    <div className="absolute inset-0 mx-auto box-content grid max-w-site grid-cols-4 px-gutter">
      <div className="border-l border-pb-linha/50" />
      <div className="border-l border-pb-linha/50" />
      <div className="border-l border-pb-linha/50" />
      <div className="border-x border-pb-linha/50" />
    </div>
  </div>
);

export default Background;
