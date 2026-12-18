import { useRef } from 'react';
import { SOBRE, BASTIDOR, INSTAGRAM, GITHUB } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION } from '../lib/gsap';
import { useBrasiliaClock } from '../hooks/useBrasiliaClock';

const FOTO = 'absolute bottom-0 left-1/2 w-[92%] max-w-none -translate-x-1/2';

// Sobre, curto: quem faz, de onde, e a linha discreta de bastidor (ferramentas e formação).
const About = () => {
  const rootRef = useRef(null);
  const time = useBrasiliaClock('hm');

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        batchFade(root);
        gsap.fromTo(
          root.querySelector('[data-anel]'),
          { rotate: -90, scale: 0.9 },
          { rotate: 0, scale: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 75%' } },
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="about" className="px-gutter pb-section-end pt-section">
      <div className="mx-auto grid max-w-site grid-cols-1 items-center gap-[clamp(40px,6vw,96px)] wide:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        {/* Foto no círculo com anel verde, como nos posts: a cabeça sai pela borda de cima */}
        <div data-fade="" className="relative mx-auto aspect-square w-[min(78vw,420px)]">
          <div className="absolute inset-0 rounded-full bg-pb-contraste" />
          <div data-anel="" className="absolute -inset-[10px] rounded-full border-[6px] border-pb-slime" />
          {/* Recorte com fundo transparente: embaixo a foto fica dentro do círculo; em cima, a cabeça passa da borda */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <img src={SOBRE.foto} alt={SOBRE.fotoAlt} loading="lazy" decoding="async" className={FOTO} />
          </div>
          <div className="absolute inset-0 [clip-path:inset(-40%_0_50%_0)]">
            <img src={SOBRE.foto} alt="" aria-hidden="true" loading="lazy" decoding="async" className={FOTO} />
          </div>
        </div>

        <div>
          <span data-fade="" className="mb-5 block text-sm font-bold uppercase tracking-[0.14em] text-pb-verde">
            {SOBRE.label}
          </span>
          <h2 data-fade="" className="m-0 text-[clamp(38px,4.8vw,68px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            {SOBRE.titulo}
          </h2>
          {SOBRE.texto.map((p) => (
            <p key={p} data-fade="" className="mb-0 mt-6 max-w-[620px] text-[18px] leading-[1.65] text-pb-apoio [text-wrap:pretty]">
              {p}
            </p>
          ))}
          <div data-fade="" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
            <a href={INSTAGRAM.href} target="_blank" rel="noreferrer" className="font-bold text-pb-azul underline-offset-4 hover:underline">
              {INSTAGRAM.handle} no Instagram
            </a>
            <span className="text-pb-apoio">
              Manhuaçu, MG · <span className="tabular-nums text-pb-texto">{time}</span>
            </span>
          </div>

          {/* Bastidor: uma linha discreta, para quem quiser saber como é feito */}
          <p data-fade="" className="mb-0 mt-10 max-w-[620px] border-t border-pb-linha pt-5 text-[13px] leading-[1.7] text-pb-apoio">
            <span className="font-bold text-pb-texto">{BASTIDOR.label}:</span> feito com {BASTIDOR.ferramentas}. {BASTIDOR.formacao}.{' '}
            <a href={GITHUB} target="_blank" rel="noreferrer" className="text-pb-texto underline decoration-pb-linha underline-offset-4 hover:decoration-pb-texto">
              Ver o GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
