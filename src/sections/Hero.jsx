import { useEffect, useRef } from 'react';
import { HERO, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, MOTION } from '../lib/gsap';
import MagneticButton from '../components/ui/MagneticButton';
import LogoAnimada from '../components/brand/LogoAnimada';

// "[achado.]" → { texto: 'achado.', marca: true }
const parseLinha = (linha) => {
  const m = linha.match(/^\[(.*)\]$/);
  return m ? { texto: m[1], marca: true } : { texto: linha, marca: false };
};

const Hero = ({ revealed, logoPronta = false, logoEscondida = false }) => {
  const rootRef = useRef(null);
  const introRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const linhas = gsap.utils.toArray('[data-hero-line]', root);
        const fades = gsap.utils.toArray('[data-hero-fade]', root);
        const marca = root.querySelector('[data-marca]');
        gsap.set(marca, { scaleX: 0 });

        introRef.current = gsap
          .timeline({ paused: true, delay: 0.15 })
          .fromTo(linhas, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.09 })
          .to(marca, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' }, '-=0.45')
          .fromTo(fades, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '-=0.6');

        return () => {
          introRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (revealed) introRef.current?.play();
  }, [revealed]);

  return (
    <section ref={rootRef} id="home" className="relative overflow-hidden px-gutter pb-[clamp(48px,6vw,80px)] pt-[clamp(104px,12vw,140px)]">
      {/* Estrela: no desktop sangra pela direita, atrás do texto; no celular fica no alto, à direita */}
      <LogoAnimada
        play={revealed}
        pronta={logoPronta}
        escondida={logoEscondida}
        className="pointer-events-none absolute right-[-22vw] top-[64px] h-[78vw] w-[78vw] wide:right-[-12vw] wide:top-1/2 wide:h-[min(90vh,56vw)] wide:w-[min(90vh,56vw)] wide:-translate-y-[46%]"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-200px)] w-full max-w-site flex-col justify-end gap-10 pt-[46vw] wide:justify-center wide:pt-0">
        <div data-hero-fade="" className="relative flex flex-col gap-1 text-[15px] text-pb-apoio sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
          <span className="font-bold text-pb-texto">{HERO.kicker}</span>
          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-pb-apoio sm:block" />
          <span>{HERO.lugar}</span>
        </div>

        <h1 className="m-0 max-w-[11ch] text-[clamp(52px,12vw,96px)] wide:text-[clamp(72px,7.6vw,124px)] font-extrabold leading-[0.95] tracking-[-0.045em]">
          <span className="sr-only">{MARCA.bandeira}</span>
          {HERO.titulo.map((linha) => {
            const { texto, marca } = parseLinha(linha);
            return (
              <span key={linha} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line="" className="block">
                  {marca ? (
                    <span className="marca-texto">
                      <span data-marca="" />
                      {texto}
                    </span>
                  ) : (
                    texto
                  )}
                </span>
              </span>
            );
          })}
        </h1>

        <div className="relative flex max-w-[600px] flex-col items-start gap-7">
          <p data-hero-fade="" className="m-0 text-[clamp(18px,1.6vw,22px)] leading-[1.55] text-pb-apoio [text-wrap:pretty]">
            {MARCA.apoio}
          </p>
          <div data-hero-fade="" className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact" strength={0.3} className="btn btn-slime">
              {HERO.ctaPrincipal}
              <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 brightness-0" />
            </MagneticButton>
            <MagneticButton href="#cases" strength={0.3} className="btn btn-linha">
              {HERO.ctaSecundario}
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
