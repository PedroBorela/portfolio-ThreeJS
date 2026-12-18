import { useRef } from 'react';
import { SOBRE, BASTIDOR, INSTAGRAM, GITHUB } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION } from '../lib/gsap';
import Cabeca from '../components/ui/Cabeca';

const FOTO = 'absolute bottom-0 left-1/2 w-[92%] max-w-none -translate-x-1/2';
import { useBrasiliaClock } from '../hooks/useBrasiliaClock';

// Sobre, curto: quem faz, de onde, e a linha discreta de bastidor (ferramentas e formação).
const About = () => {
  const rootRef = useRef(null);
  const time = useBrasiliaClock('hm');

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        revelar(root);
        // O anel gira e assenta quando a seção chega, e o círculo sobe um pouco mais devagar que a página
        gsap.fromTo(
          root.querySelector('[data-anel]'),
          { rotate: -90, scale: 0.9 },
          { rotate: 0, scale: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 75%', once: true } },
        );
        gsap.fromTo(
          root.querySelector('[data-foto-circulo]'),
          { yPercent: 10 },
          { yPercent: -6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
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
        <div data-foto-circulo="" className="relative mx-auto aspect-square w-[min(78vw,420px)]">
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
          <Cabeca numero="07">{SOBRE.label}</Cabeca>
          <h2 data-split="" className="mb-0 mt-[clamp(24px,3vw,40px)] text-[clamp(40px,5.4vw,84px)] font-extrabold leading-[1] tracking-[-0.045em]">
            {SOBRE.titulo}
          </h2>
          {SOBRE.texto.map((p) => (
            <p key={p} data-split="texto" className="mb-0 mt-6 max-w-[620px] text-[18px] leading-[1.65] text-pb-apoio [text-wrap:pretty]">
              {p}
            </p>
          ))}
          <div data-sobe="" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
            <a href={INSTAGRAM.href} target="_blank" rel="noreferrer" className="font-bold text-pb-azul underline-offset-4 hover:underline">
              {INSTAGRAM.handle} no Instagram
            </a>
            <span className="text-pb-apoio">
              Manhuaçu, MG · <span className="tabular-nums text-pb-texto">{time}</span>
            </span>
          </div>

          {/* Bastidor: uma linha discreta, para quem quiser saber como é feito */}
          <p data-sobe="" className="mb-0 mt-10 max-w-[620px] border-t border-pb-linha pt-5 text-[13px] leading-[1.7] text-pb-apoio">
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
