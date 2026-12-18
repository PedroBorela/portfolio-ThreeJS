import { useRef } from 'react';
import { CRENCA, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION, REDUCE, WIDE } from '../lib/gsap';
import Cabeca from '../components/ui/Cabeca';

// A crença ocupa a tela: a frase fica presa enquanto as palavras acendem com a rolagem.
// O fim ("direito de todo negócio bom.") entra na Gorgias, a fonte de destaque do kit.
const Crenca = () => {
  const rootRef = useRef(null);
  const palavras = MARCA.crenca.split(' ');
  const inicioDestaque = palavras.findIndex((p) => p.startsWith(CRENCA.destaque));

  useGSAP(
    () => {
      const root = rootRef.current;
      const words = gsap.utils.toArray('[data-word]', root);
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, wide: WIDE }, (ctx) => {
        if (!ctx.conditions.motion) return;
        revelar(root);
        const presa = ctx.conditions.wide;
        gsap
          .timeline({
            scrollTrigger: presa
              ? { trigger: root, start: 'top top', end: '+=110%', pin: true, scrub: 0.6, anticipatePin: 1 }
              : { trigger: root.querySelector('p'), start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
          })
          .fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none' })
          .fromTo(root.querySelectorAll('[data-destaque]'), { yPercent: 30 }, { yPercent: 0, stagger: 0.1, ease: 'power2.out' }, '<+=0.9');
      });
      mm.add(REDUCE, () => gsap.set(words, { opacity: 1 }));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label={CRENCA.label}
      className="flex flex-col justify-center px-gutter pb-section-end pt-section wide:min-h-screen wide:py-24"
    >
      <div className="mx-auto w-full max-w-site">
        <Cabeca numero="01">{CRENCA.label}</Cabeca>
        <p className="mb-0 mt-[clamp(32px,5vw,64px)] font-display text-[clamp(34px,6.2vw,104px)] font-semibold leading-[1.04] tracking-[-0.04em] text-pb-texto">
          {palavras.map((palavra, i) => {
            const destaque = i >= inicioDestaque;
            return (
              <span key={i} className={`mr-[0.22em] inline-block ${destaque ? 'overflow-hidden align-bottom' : ''}`}>
                <span
                  data-word=""
                  data-destaque={destaque || undefined}
                  className={`inline-block opacity-[0.12] ${destaque ? 'font-destaque font-normal tracking-[-0.01em] text-pb-verde' : ''}`}
                >
                  {palavra}
                </span>
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};

export default Crenca;
