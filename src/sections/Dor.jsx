import { useRef } from 'react';
import { DOR, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION } from '../lib/gsap';
import { Bordao } from '../components/brand/Logo';

// A dúvida do cliente e a resposta do Líder ("Eu mostro funcionando.")
const Dor = () => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => batchFade(rootRef.current));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label="A dúvida e a resposta" className="px-gutter pb-section-end">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-5 wide:grid-cols-2">
        <figure data-fade="" className="card m-0 flex flex-col justify-between gap-10 p-[clamp(28px,4vw,56px)]">
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-pb-apoio">{DOR.labelDuvida}</span>
          <blockquote className="m-0 font-display text-[clamp(26px,3vw,42px)] font-semibold leading-[1.15] tracking-[-0.025em] text-pb-texto">
            “{MARCA.dor}”
          </blockquote>
          <figcaption className="text-base leading-[1.6] text-pb-apoio">{DOR.legenda}</figcaption>
        </figure>

        <div data-fade="" className="flex flex-col justify-between gap-10 rounded-[12px] bg-pb-contraste p-[clamp(28px,4vw,56px)] text-pb-sobre">
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-pb-inv">{DOR.labelResposta}</span>
          <p className="m-0 text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
            <Bordao texto={MARCA.bordao} />
          </p>
          <p className="m-0 max-w-[520px] text-[17px] leading-[1.65] text-pb-sobre/80 [text-wrap:pretty]">{DOR.texto}</p>
        </div>
      </div>
    </section>
  );
};

export default Dor;
