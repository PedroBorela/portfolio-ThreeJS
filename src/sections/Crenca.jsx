import { useRef } from 'react';
import { CRENCA, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION, REDUCE } from '../lib/gsap';

// A crença da marca, acendendo palavra por palavra com a rolagem. A palavra-chave fica em verde legível.
const Crenca = () => {
  const rootRef = useRef(null);
  const frasesRef = useRef(null);
  const palavras = MARCA.crenca.split(' ');

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        batchFade(root);
        gsap.to(gsap.utils.toArray('[data-word]', root), {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: frasesRef.current, start: 'top 80%', end: 'bottom 50%', scrub: true },
        });
      });
      mm.add(REDUCE, () => gsap.set(gsap.utils.toArray('[data-word]', root), { opacity: 1 }));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label={CRENCA.label} className="px-gutter pb-section-end pt-section">
      <div className="mx-auto max-w-site">
        <span data-fade="" className="block text-sm font-bold uppercase tracking-[0.14em] text-pb-verde">
          {CRENCA.label}
        </span>
        <p
          ref={frasesRef}
          className="mb-0 mt-8 max-w-[1120px] font-display text-[clamp(30px,4.6vw,68px)] font-semibold leading-[1.1] tracking-[-0.03em] text-pb-texto"
        >
          {palavras.map((palavra, i) => (
            <span
              key={i}
              data-word=""
              className={`mr-[0.24em] inline-block opacity-[0.16] ${palavra.startsWith(CRENCA.destaque) ? 'text-pb-verde' : ''}`}
            >
              {palavra}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Crenca;
