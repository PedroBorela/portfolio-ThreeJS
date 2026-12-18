import { useRef } from 'react';
import { DOR, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION } from '../lib/gsap';
import { Bordao } from '../components/brand/Logo';
import Cabeca from '../components/ui/Cabeca';

// A dúvida do cliente e a resposta do Líder, sem caixas: a citação de um lado,
// "Eu mostro funcionando." do outro, separadas por uma linha que se desenha.
// Com a rolagem, cada lado chega da sua borda e os dois se encontram no meio.
const Dor = () => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        revelar(root);
        // Cada lado chegando da sua borda só na tela larga: no celular deslocava o texto da margem
        if (window.matchMedia('(min-width: 861px)').matches) {
          const ida = { trigger: root, start: 'top 85%', end: 'center 55%', scrub: 0.8 };
          gsap.fromTo('[data-lado="duvida"]', { xPercent: -8 }, { xPercent: 0, ease: 'none', scrollTrigger: ida });
          gsap.fromTo('[data-lado="resposta"]', { xPercent: 8 }, { xPercent: 0, ease: 'none', scrollTrigger: ida });
        }
        gsap.fromTo(
          '[data-aspas]',
          { y: 24, rotate: -8 },
          { y: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'center center', scrub: true } },
        );
        gsap.fromTo(
          '[data-divisa]',
          { scaleY: 0, scaleX: 0 },
          { scaleY: 1, scaleX: 1, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: root, start: 'top 70%', once: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-label="A dúvida e a resposta" className="overflow-hidden px-gutter pb-section-end">
      <div className="mx-auto max-w-site">
        <Cabeca numero="02">
          {DOR.labelDuvida} e {DOR.labelResposta.toLowerCase()}
        </Cabeca>

        <div className="mt-[clamp(96px,11vw,170px)] grid grid-cols-1 gap-12 wide:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] wide:gap-[clamp(40px,5vw,88px)]">
          <figure data-lado="duvida" className="relative m-0 flex flex-col gap-8">
            {/* Aspas desenhadas em SVG e no fluxo, acima do rótulo: o glifo grande da Gorgias passava
                por cima de "A dúvida" e o Safari cortava a tinta que saía da caixa da letra */}
            <svg
              data-aspas=""
              aria-hidden="true"
              viewBox="0 0 48 40"
              preserveAspectRatio="xMinYMid meet"
              fill="currentColor"
              className="block aspect-[6/5] h-[clamp(40px,4.6vw,68px)] w-auto self-start origin-bottom-left text-pb-slime"
            >
              {[0, 25].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <circle cx="11.5" cy="28" r="11" />
                  <path d="M0.5 28 C0.5 14 7 4.5 19 0.5 L21 5.5 C13.5 9.5 10.5 15 11 19 Z" />
                </g>
              ))}
            </svg>
            <span className="-mt-3 text-[14px] font-medium text-pb-apoio">{DOR.labelDuvida}</span>
            <blockquote
              data-split=""
              className="relative m-0 font-display text-[clamp(30px,3.6vw,56px)] font-semibold leading-[1.1] tracking-[-0.03em] text-pb-texto"
            >
              {MARCA.dor}
            </blockquote>
            <figcaption data-split="texto" className="max-w-[460px] text-[17px] leading-[1.6] text-pb-apoio">
              {DOR.legenda}
            </figcaption>
          </figure>

          <span
            data-divisa=""
            aria-hidden="true"
            className="block h-px w-full origin-left bg-pb-linha wide:h-full wide:w-px wide:origin-top"
          />

          <div data-lado="resposta" className="flex flex-col justify-end gap-8">
            <span className="text-[14px] font-medium text-pb-apoio">{DOR.labelResposta}</span>
            <p className="m-0 text-[clamp(44px,5.6vw,92px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-pb-texto">
              <Bordao texto={MARCA.bordao} />
            </p>
            <p data-split="texto" className="m-0 max-w-[520px] text-[17px] leading-[1.65] text-pb-apoio">
              {DOR.texto}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dor;
