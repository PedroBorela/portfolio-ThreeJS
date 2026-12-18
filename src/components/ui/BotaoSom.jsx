import { useEffect, useRef, useState } from 'react';
import { gsap, matches, REDUCE } from '../../lib/gsap';
import { alternarSom, ouvirSom, somAtivo } from '../../lib/som';

// Liga e desliga os sons do site. Quatro barrinhas que dançam quando o som está ligado
// e ficam baixas e paradas quando está desligado.
const BotaoSom = ({ className = '' }) => {
  const [ligado, setLigado] = useState(somAtivo);
  const barrasRef = useRef(null);

  useEffect(() => ouvirSom(setLigado), []);

  useEffect(() => {
    const barras = barrasRef.current?.children;
    if (!barras) return undefined;
    gsap.killTweensOf(barras);
    if (!ligado || matches(REDUCE)) {
      gsap.to(barras, { scaleY: ligado ? 0.6 : 0.18, duration: 0.4, ease: 'power3.out' });
      return undefined;
    }
    const tweens = [...barras].map((b, i) =>
      gsap.fromTo(b, { scaleY: 0.2 }, { scaleY: 1, duration: 0.42 + i * 0.09, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.07 }),
    );
    return () => tweens.forEach((t) => t.kill());
  }, [ligado]);

  return (
    <button
      type="button"
      data-som="nenhum"
      onClick={() => alternarSom()}
      aria-pressed={ligado}
      aria-label={ligado ? 'Desligar os sons do site' : 'Ligar os sons do site'}
      title={ligado ? 'Som ligado' : 'Som desligado'}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-pb-linha text-pb-texto transition-colors hover:border-pb-texto ${className}`}
    >
      <span ref={barrasRef} aria-hidden="true" className="flex h-[14px] items-end gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="block h-full w-[2px] origin-bottom rounded-full bg-current" />
        ))}
      </span>
    </button>
  );
};

export default BotaoSom;
