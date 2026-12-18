import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { STAR, ORBIT } from './logoPaths';
import { PEDACOS, tracarLogo } from './logoMotion';

// Tela de carregamento: a "Assinatura com traço" aprovada (porte do artifact, mesmo quadro 1920×1080,
// mesmas posições e tempos), com o glitch do nome que entrou no vídeo aprovado. Clique ou tecla pula.
const NOME = 'pedroborela';
const TUDO = `${NOME}.dev`;
const SUJO = '#&0<$A%@!?*/';

const Intro = ({ onDone }) => {
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(false);

  const sair = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    tlRef.current?.kill();
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: onDone,
    });
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      const logo = root.querySelector('[data-logo]');
      const svgLogo = root.querySelector('[data-logo-svg]');
      const m = root.querySelector('[data-m]');
      const d = root.querySelector('[data-d]');
      const c = root.querySelector('[data-c]');
      const txt = root.querySelector('[data-txt]');
      const fantasmas = root.querySelectorAll('[data-fantasma]');

      const escrever = (s) => {
        m.textContent = s.slice(0, NOME.length);
        d.textContent = s.slice(NOME.length);
        fantasmas.forEach((f) => {
          f.textContent = s;
        });
      };
      escrever('');
      gsap.set(txt, { opacity: 0 });

      const tl = gsap.timeline({ onComplete: sair });
      tlRef.current = tl;
      tracarLogo(gsap, tl, svgLogo, 0);

      const t = { k: 0 };
      tl.to(logo, { attr: { transform: 'translate(473 540) scale(.43)' }, duration: 0.7, ease: 'power3.inOut' }, 3.0)
        .set(txt, { opacity: 1 }, 3.65)
        .to(t, { k: TUDO.length, duration: 1.1, ease: 'none', onUpdate: () => escrever(TUDO.slice(0, Math.round(t.k))) }, 3.65)
        .to(c, { opacity: 0, repeat: 1, yoyo: true, duration: 0.2, ease: 'steps(1)' }, 4.8);

      // Glitch: letras trocadas e o nome em vermelho/ciano deslocados, por 0,4 s
      const g = { v: 0 };
      tl.to(
        g,
        {
          v: 1,
          duration: 0.42,
          ease: 'none',
          onUpdate: () => {
            const forte = Math.sin(g.v * Math.PI);
            const s = TUDO.split('')
              .map((ch) => (Math.random() < forte * 0.45 ? SUJO[Math.floor(Math.random() * SUJO.length)] : ch))
              .join('');
            m.textContent = s.slice(0, NOME.length);
            d.textContent = s.slice(NOME.length);
            const dx = (Math.random() - 0.5) * 22 * forte;
            fantasmas.forEach((f, i) => {
              f.setAttribute('opacity', String(0.75 * forte));
              f.setAttribute('transform', `translate(${i === 0 ? dx : -dx} ${(Math.random() - 0.5) * 6 * forte})`);
            });
          },
          onComplete: () => {
            escrever(TUDO);
            fantasmas.forEach((f) => f.setAttribute('opacity', '0'));
          },
        },
        5.25,
      ).to({}, { duration: 0.55 });
    },
    { scope: rootRef },
  );

  useEffect(() => {
    const pular = (e) => {
      if (e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return;
      sair();
    };
    window.addEventListener('keydown', pular);
    return () => window.removeEventListener('keydown', pular);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      onClick={sair}
      className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-pb-fundo text-pb-texto"
      role="presentation"
    >
      {/* mesmo sistema de coordenadas 1920×1080 do original, enquadrado só na área usada (logo + nome) */}
      <svg viewBox="220 280 1580 520" className="h-auto w-[min(92vw,1180px)]" aria-hidden="true">
        <g data-logo="" transform="translate(960 540) scale(.43)">
          {/* o svg interno reusa a mesma estrutura do LogoDesenho, desenhado no mesmo sistema de coordenadas */}
          <LogoInterna />
        </g>
        <g data-txt="" fontFamily="Sora, Inter, sans-serif" fontWeight="800" fontSize="110" letterSpacing="-2">
          <text data-fantasma="" x="733" y="580" fill="#ff2a6d" opacity="0" />
          <text data-fantasma="" x="733" y="580" fill="#22d3ee" opacity="0" />
          <text x="733" y="580" fill="currentColor">
            <tspan data-m="" />
            <tspan data-d="" fill="rgb(var(--pb-verde))" />
            <tspan data-c="" fill="#8CE63C">
              |
            </tspan>
          </text>
        </g>
      </svg>
      <span className="sr-only">Carregando pedroborela.dev</span>
    </div>
  );
};

export default Intro;

// Mesmas camadas do LogoDesenho, mas como <g> dentro do quadro 1920×1080 (como no artifact).
function LogoInterna() {
  return (
    <g data-logo-svg="">
      <defs>
        <clipPath id="intro-o">
          <path data-orb-clip="" d="M0,0Z" />
        </clipPath>
        <radialGradient id="intro-g">
          <stop offset="0" stopColor="#8CE63C" stopOpacity=".9" />
          <stop offset="1" stopColor="#8CE63C" stopOpacity="0" />
        </radialGradient>
        <filter id="intro-b" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g data-pl="">
        {PEDACOS.map((d, i) => (
          <path
            key={`l${i}`}
            data-luz={i}
            d={d}
            fill="none"
            stroke="#8CE63C"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            strokeDasharray="0.07 0.93"
            filter="url(#intro-b)"
            opacity="0"
          />
        ))}
        <path data-sf="" fill="currentColor" fillRule="evenodd" d={STAR} opacity="0" />
        <g data-ln="">
          {PEDACOS.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" opacity="0" />
          ))}
        </g>
        {PEDACOS.map((_, i) => (
          <g key={i} data-pen="" opacity="0">
            <circle r="70" fill="url(#intro-g)" />
            <circle r="13" fill="#F2FFE6" />
          </g>
        ))}
        <g clipPath="url(#intro-o)">
          <path fill="#8CE63C" d={ORBIT} />
        </g>
      </g>
    </g>
  );
}
