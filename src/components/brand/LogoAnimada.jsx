import { useEffect, useRef } from 'react';
import { gsap, useGSAP, MOTION, REDUCE } from '../../lib/gsap';
import LogoDesenho from './LogoDesenho';
import { tracarLogo, logoPronta, logoVazia, luzContinua } from './logoMotion';

// Estrela grande do topo: a "Órbita com traço" aprovada (porte do artifact), depois uma luz verde
// percorrendo o contorno e um brilho que respira em volta.
// `pronta`: a tela de carregamento já desenhou a logo, então aqui ela já entra desenhada.
const LogoAnimada = ({ play, pronta = false, className = '' }) => {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const startRef = useRef(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        logoVazia(gsap, svg);
        const luz = luzContinua(gsap, svg);
        let tl = null;

        startRef.current = () => {
          if (tl) return;
          tl = gsap.timeline();
          if (pronta) {
            logoPronta(gsap, svg);
            tl.add(() => luz.tl.play(), 0.2);
          } else {
            const fim = tracarLogo(gsap, tl, svg, 0.1);
            tl.add(() => luz.tl.play(), fim + 1.3);
          }
          gsap.fromTo('[data-brilho]', { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'power2.out', delay: pronta ? 0 : 1.6 });
        };

        // Brilho que respira
        gsap.to('[data-brilho]', { scale: 1.08, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

        // Leve paralaxe ao rolar
        gsap.to(svg, {
          yPercent: 8,
          rotate: 4,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
        });

        return () => {
          startRef.current = null;
          tl?.kill();
          luz.tl.kill();
        };
      });

      mm.add(REDUCE, () => {
        logoPronta(gsap, svg);
        gsap.set('[data-brilho]', { opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (play) startRef.current?.();
  }, [play]);

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      <div
        data-brilho=""
        className="absolute inset-[-6%] rounded-full opacity-0"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255,240,190,0.30), rgba(255,200,110,0.14) 30%, rgba(140,230,60,0.16) 52%, rgba(140,230,60,0) 74%)',
        }}
      />
      <LogoDesenho ref={svgRef} luz className="relative h-full w-full text-pb-texto" />
    </div>
  );
};

export default LogoAnimada;
