import { useRef } from 'react';
import { PROCESS, PROCESSO } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION } from '../lib/gsap';
import SectionTitle from '../components/ui/SectionTitle';

// Os 4 passos, do primeiro contato ao negócio no ar. Usado na home e em /servicos.
const Processo = ({ label = PROCESSO.label, id = 'processo' }) => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        batchFade(root);
        // A linha verde corre pelos passos conforme a rolagem
        gsap.fromTo(
          root.querySelector('[data-trilho]'),
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.querySelector('ol'), start: 'top 85%', end: 'bottom 55%', scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id={id} className="px-gutter pb-section-end pt-section">
      <div className="mx-auto max-w-site">
        <span data-fade="" className="mb-5 block text-sm font-bold uppercase tracking-[0.14em] text-pb-verde">
          {label}
        </span>
        <SectionTitle lines={PROCESSO.titulo} className="text-[clamp(40px,5.4vw,80px)] leading-[1.02] tracking-[-0.04em]" />
        <div className="relative mt-[clamp(40px,5vw,64px)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-pb-linha" />
          <span data-trilho="" aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left bg-pb-verde" />
          <ol className="m-0 grid list-none grid-cols-1 gap-x-7 gap-y-10 p-0 pt-8 wide:grid-cols-4">
            {PROCESS.map((step) => (
              <li key={step.n} data-fade="">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pb-slime font-display text-sm font-extrabold text-pb-texto tabular-nums">
                  {step.n}
                </span>
                <h3 className="mb-2 mt-5 text-[22px] font-extrabold tracking-[-0.02em]">{step.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-pb-apoio [text-wrap:pretty]">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Processo;
