import { useEffect, useRef } from 'react';
import { HERO, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, MOTION } from '../lib/gsap';
import MagneticButton from '../components/ui/MagneticButton';
import BotaoContato from '../components/contato/BotaoContato';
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
          .fromTo(fades, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '-=0.6')
          .fromTo(root.querySelector('[data-hero-regua]'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut' }, 0.3);

        // Ao rolar, o título sobe mais rápido que o resto e o texto de apoio fica um pouco para trás
        const saida = { trigger: root, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(root.querySelector('h1'), { yPercent: -18, ease: 'none', scrollTrigger: saida });
        gsap.to(root.querySelector('[data-hero-apoio]'), { yPercent: -30, ease: 'none', scrollTrigger: saida });

        // Indicador de rolagem: um traço que desce e some, em loop
        gsap.fromTo(
          root.querySelector('[data-hero-desce]'),
          { scaleY: 0, transformOrigin: '50% 0%' },
          { keyframes: [{ scaleY: 1, transformOrigin: '50% 0%', duration: 0.7, ease: 'power2.inOut' }, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, ease: 'power2.inOut' }], repeat: -1, repeatDelay: 0.4 },
        );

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
        className="pointer-events-none absolute right-[-22vw] top-[64px] h-[78vw] w-[78vw] sm:right-[-8vw] sm:h-[56vw] sm:w-[56vw] wide:right-[-12vw] wide:top-1/2 wide:h-[min(90vh,56vw)] wide:w-[min(90vh,56vw)] wide:-translate-y-[46%]"
      />

      <div className="relative mx-auto flex min-h-[calc(var(--altura-tela,100svh)-150px)] w-full max-w-site flex-col justify-end gap-10 pt-[46vw] wide:justify-center wide:pt-0">
        <h1 className="m-0 max-w-[11ch] text-[clamp(52px,13vw,104px)] wide:text-[clamp(80px,8.6vw,150px)] font-extrabold leading-[0.92] tracking-[-0.05em]">
          <span className="sr-only">{MARCA.bandeira}</span>
          {HERO.titulo.map((linha) => {
            const { texto, marca } = parseLinha(linha);
            return (
              <span key={linha} aria-hidden="true" className="-my-[0.14em] block overflow-hidden py-[0.14em]">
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

        <div data-hero-apoio="" className="relative flex max-w-[600px] flex-col items-start gap-7">
          <p data-hero-fade="" className="m-0 text-[clamp(18px,1.6vw,22px)] leading-[1.55] text-pb-apoio [text-wrap:pretty]">
            {MARCA.apoio}
          </p>
          <div data-hero-fade="" className="flex flex-wrap items-center gap-3">
            <BotaoContato strength={0.3} className="btn btn-slime">
              {HERO.ctaPrincipal}
              <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 brightness-0" />
            </BotaoContato>
            <MagneticButton href="#cases" strength={0.3} className="btn btn-linha">
              {HERO.ctaSecundario}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Régua de baixo: o que é e onde, à esquerda; indicador de rolagem à direita */}
      <div className="relative mx-auto mt-[clamp(40px,6vw,72px)] w-full max-w-site">
        <span data-hero-regua="" aria-hidden="true" className="block h-px origin-left bg-pb-linha" />
        <div data-hero-fade="" className="flex items-start justify-between gap-6 pt-4 text-[14px] text-pb-apoio">
          <p className="m-0 flex flex-col gap-0.5 sm:flex-row sm:gap-x-3">
            <span className="font-bold text-pb-texto">{HERO.kicker}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>{HERO.lugar}</span>
          </p>
          <span aria-hidden="true" className="relative mr-2 mt-0.5 block h-10 w-px overflow-hidden bg-pb-linha">
            <span data-hero-desce="" className="absolute inset-0 bg-pb-texto" />
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
