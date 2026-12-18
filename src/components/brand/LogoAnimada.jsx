import { useEffect, useRef } from 'react';
import { gsap, useGSAP, MOTION, REDUCE } from '../../lib/gsap';
import { STAR, ORBIT, VIEWBOX } from './logoPaths';

// Estrela grande do topo, com a assinatura de motion da marca ("órbita com traço"):
// o traço desenha a estrela, ela preenche, a órbita verde fecha e uma luz verde passa a percorrer o contorno.
// Os caminhos são os do arquivo oficial; nada é redesenhado.
const LogoAnimada = ({ play, className = '' }) => {
  const rootRef = useRef(null);
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const traco = root.querySelector('[data-traco]');
      const fill = root.querySelector('[data-fill]');
      const orbita = root.querySelector('[data-orbita-clip]');
      const luz = root.querySelector('[data-luz]');
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        gsap.set(traco, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(fill, { opacity: 0 });
        gsap.set(orbita, { attr: { width: 0 } });
        gsap.set(luz, { strokeDasharray: '0.035 0.965', strokeDashoffset: 0, opacity: 0 });

        tlRef.current = gsap
          .timeline({ paused: true })
          .to(traco, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
          .to(fill, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.35')
          .to(traco, { opacity: 0, duration: 0.5 }, '<0.2')
          .to(orbita, { attr: { width: 1400 }, duration: 1, ease: 'power3.inOut' }, '-=0.5')
          .to(luz, { opacity: 1, duration: 0.4 }, '-=0.2')
          .add(() => {
            // Luz contínua no contorno: um laço a cada 7 s, sem pressa
            gsap.to(luz, { strokeDashoffset: -1, duration: 7, ease: 'none', repeat: -1 });
          });

        // Leve paralaxe ao rolar (no svg: o div de fora guarda o posicionamento em CSS)
        gsap.to(root.querySelector('svg'), {
          yPercent: 8,
          rotate: 4,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
        });
        return () => {
          tlRef.current = null;
        };
      });

      mm.add(REDUCE, () => {
        gsap.set(traco, { opacity: 0 });
        gsap.set(luz, { opacity: 0 });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (play) tlRef.current?.play();
  }, [play]);

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      <svg viewBox={VIEWBOX} className="h-full w-full overflow-visible">
        <defs>
          {/* A órbita aparece varrida da esquerda para a direita, na direção em que corta a estrela */}
          <clipPath id="orbita-clip">
            <rect data-orbita-clip="" x="-700" y="-700" width="1400" height="1400" />
          </clipPath>
        </defs>
        <path data-fill="" d={STAR} fill="#101411" fillRule="evenodd" />
        <path
          data-traco=""
          d={STAR}
          pathLength="1"
          fill="none"
          stroke="#101411"
          strokeWidth="6"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          data-luz=""
          d={STAR}
          pathLength="1"
          fill="none"
          stroke="#8CE63C"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity="0"
        />
        <path d={ORBIT} fill="#8CE63C" clipPath="url(#orbita-clip)" />
      </svg>
    </div>
  );
};

export default LogoAnimada;
