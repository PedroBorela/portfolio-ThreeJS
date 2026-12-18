import { useRef } from 'react';
import { PROCESS, PROCESSO } from '../constants/portfolio';
import { tocar } from '../lib/som';
import { gsap, useGSAP, revelar, MOTION, REDUCE, WIDE } from '../lib/gsap';
import SectionTitle from '../components/ui/SectionTitle';
import Cabeca from '../components/ui/Cabeca';

// Os 4 passos, do primeiro contato ao negócio no ar. Usado na home e em /servicos.
// No desktop a seção fica presa: a linha verde avança e cada passo acende quando ela chega nele.
// No celular a linha corre na vertical, ao lado dos passos.
const NOTAS = [1, 1.26, 1.5, 2];

const Processo = ({ label = PROCESSO.label, id = 'processo', numero }) => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const passos = gsap.utils.toArray('[data-passo]', root);
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, wide: WIDE }, (ctx) => {
        if (!ctx.conditions.motion) return;
        revelar(root);
        const presa = ctx.conditions.wide;
        const tl = gsap.timeline({
          scrollTrigger: presa
            ? { trigger: root, start: 'top top', end: '+=140%', pin: true, scrub: 0.6, anticipatePin: 1 }
            : { trigger: root.querySelector('ol'), start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
        });
        tl.fromTo(root.querySelector('[data-trilho]'), presa ? { scaleX: 0 } : { scaleY: 0 }, {
          scaleX: 1,
          scaleY: 1,
          ease: 'none',
          duration: passos.length,
        });
        passos.forEach((passo, i) => {
          tl.fromTo(passo, { opacity: 0.22 }, { opacity: 1, duration: 0.4, ease: 'none' }, i * 0.92)
            .fromTo(passo.querySelector('[data-n]'), { yPercent: 60 }, { yPercent: 0, duration: 0.5, ease: 'power2.out' }, i * 0.92)
            .fromTo(passo.querySelector('[data-ponto]'), { scale: 0 }, { scale: 1, duration: 0.2, ease: 'back.out(3)' }, i * 0.92)
            // um sino por passo, subindo de nota (dó, mi, sol, dó) só quando a rolagem desce
            .call(
              () => {
                if (tl.scrollTrigger?.direction === 1) tocar('passo', { taxa: NOTAS[i % NOTAS.length] });
              },
              null,
              i * 0.92 + 0.05,
            );
        });
      });
      mm.add(REDUCE, () => gsap.set(root.querySelector('[data-trilho]'), { scaleX: 1, scaleY: 1 }));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id={id}
      className="flex flex-col justify-center px-gutter pb-section-end pt-section wide:min-h-screen wide:py-24"
    >
      <div className="mx-auto w-full max-w-site">
        <Cabeca numero={numero}>{label}</Cabeca>
        <SectionTitle
          lines={PROCESSO.titulo}
          className="mt-[clamp(24px,3vw,40px)] text-[clamp(40px,5.4vw,84px)] leading-[1] tracking-[-0.045em]"
        />
        <div className="relative mt-[clamp(48px,6vw,88px)]">
          {/* Trilho: horizontal no desktop, vertical no celular */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-px bg-pb-linha wide:bottom-auto wide:left-0 wide:right-0 wide:h-px wide:w-auto"
          />
          <span
            data-trilho=""
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-pb-verde wide:bottom-auto wide:left-0 wide:right-0 wide:h-[2px] wide:w-auto wide:origin-left"
          />
          <ol className="m-0 grid list-none grid-cols-1 gap-y-12 p-0 pl-10 wide:grid-cols-4 wide:gap-x-8 wide:pl-0 wide:pt-10">
            {PROCESS.map((step) => (
              <li key={step.n} data-passo="" className="relative">
                <span
                  data-ponto=""
                  aria-hidden="true"
                  className="absolute -left-10 top-[0.6em] h-[11px] w-[11px] rounded-full bg-pb-slime wide:-top-[46px] wide:left-0"
                />
                <span className="block overflow-hidden">
                  <span
                    data-n=""
                    className="block font-display text-[clamp(56px,6vw,104px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-pb-texto tabular-nums"
                  >
                    {step.n}
                  </span>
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
