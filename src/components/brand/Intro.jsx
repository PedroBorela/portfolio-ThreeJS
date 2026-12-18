import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import LogoDesenho from './LogoDesenho';
import { tracarEstrela, orbitaEm, logoVazia } from './logoMotion';

// Tela de carregamento, enxuta (Pedro achou a anterior exagerada):
// - no centro, só a animação aprovada da logo: as canetas desenham a estrela e a órbita
//   anda junto com o progresso;
// - embaixo, o nome e o contador 000→100 numa linha fina que enche;
// - no 100 a cortina sobe e a estrela voa até o lugar dela no topo.
// Sem assinatura digitada, sem glitch, sem frase.
const MIN = 1.05; // nunca some rápido demais
const MAX = 2.1; // nem segura o visitante

const pronto = () =>
  Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true })),
  ]);

const Intro = ({ onDone, onCortina }) => {
  const rootRef = useRef(null);
  const saidaRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const svg = root.querySelector('[data-intro-logo] svg');
      const logoBox = root.querySelector('[data-intro-logo]');
      const numero = root.querySelector('[data-numero]');
      const barra = root.querySelector('[data-barra]');
      const cortina = root.querySelector('[data-cortina]');
      const rodape = root.querySelectorAll('[data-rodape]');

      const inicio = performance.now();
      logoVazia(gsap, svg);
      orbitaEm(svg, 0);

      const prog = { v: 0 };
      const pintar = () => {
        numero.textContent = String(Math.round(prog.v * 100)).padStart(3, '0');
        gsap.set(barra, { scaleX: prog.v });
        orbitaEm(svg, prog.v);
      };
      pintar();

      const tl = gsap.timeline();
      gsap.set(rodape, { yPercent: 110 });
      tl.to(rodape, { yPercent: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05 }, 0);
      tracarEstrela(gsap, tl, svg, 0.05, 1.9);
      // Até 90% num ritmo que desacelera; os últimos 10% só quando a página estiver pronta
      tl.to(prog, { v: 0.9, duration: MIN, ease: 'power2.out', onUpdate: pintar }, 0.1)
        // esperando a página: continua andando devagar, nunca para no lugar
        .to(prog, { v: 0.99, duration: 3, ease: 'power1.out', onUpdate: pintar }, 0.1 + MIN);

      let saiu = false;
      const sair = (rapido = false) => {
        if (saiu) return;
        saiu = true;
        tl.kill();
        const s = gsap.timeline({
          onComplete: () => {
            window.__pbIntroMs = Math.round(performance.now() - inicio);
            onDone();
          },
        });
        saidaRef.current = s;
        if (rapido) s.timeScale(2.2);
        gsap.set(svg.querySelector('[data-sf]'), { opacity: 1 });
        gsap.set(svg.querySelectorAll('[data-ln] path, [data-pen]'), { opacity: 0 });

        s.to(prog, { v: 1, duration: 0.22, ease: 'power2.inOut', onUpdate: pintar }, 0)
          .to(rodape, { yPercent: -110, duration: 0.45, ease: 'expo.in', stagger: 0.04 }, 0.22)
          .to(root.querySelector('[data-trilho]'), { scaleX: 0, transformOrigin: 'right center', duration: 0.5, ease: 'expo.in' }, 0.25);

        // Cortina sobe e a estrela voa até o lugar dela no topo
        s.addLabel('voo', 0.4)
          .to(cortina, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, 'voo+=0.05')
          .add(() => onCortina?.(), 'voo+=0.3')
          .add(() => {
            const alvo = document.querySelector('[data-hero-logo] svg');
            if (!alvo) {
              gsap.to(logoBox, { opacity: 0, duration: 0.4 });
              return;
            }
            const a = logoBox.getBoundingClientRect();
            const b = alvo.getBoundingClientRect();
            gsap.to(logoBox, {
              x: b.left + b.width / 2 - (a.left + a.width / 2),
              y: b.top + b.height / 2 - (a.top + a.height / 2),
              scale: b.width / a.width,
              duration: 0.75,
              ease: 'expo.inOut',
            });
          }, 'voo+=0.05')
          .to({}, { duration: 0.75 }, 'voo+=0.05');
      };

      let encerrado = false;
      pronto().then(() => {
        if (encerrado) return;
        const falta = Math.max(0, MIN + 0.1 - (performance.now() - inicio) / 1000);
        gsap.delayedCall(falta, () => sair());
      });
      const teto = gsap.delayedCall(MAX, () => sair());

      root.addEventListener('click', () => sair(true));
      const tecla = (e) => {
        if (['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return;
        sair(true);
      };
      window.addEventListener('keydown', tecla);

      return () => {
        encerrado = true;
        teto.kill();
        saidaRef.current?.kill();
        window.removeEventListener('keydown', tecla);
      };
    },
    { scope: rootRef },
  );

  useEffect(() => () => saidaRef.current?.kill(), []);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] cursor-pointer" role="presentation">
      <div data-cortina="" className="absolute inset-0 bg-pb-fundo" />

      <div className="absolute inset-0 flex items-center justify-center px-gutter text-pb-texto">
        <div data-intro-logo="" className="relative h-[clamp(120px,18vw,200px)] w-[clamp(120px,18vw,200px)]">
          <LogoDesenho className="h-full w-full" />
        </div>
      </div>

      {/* Rodapé: o nome à esquerda, o contador à direita e a linha fina de progresso */}
      <div className="absolute inset-x-0 bottom-0 px-gutter pb-[clamp(24px,3.4vw,40px)] text-pb-texto">
        <div className="mx-auto flex w-full max-w-site items-end justify-between gap-6 font-display text-[clamp(16px,1.5vw,20px)] font-bold leading-none tracking-[-0.02em]">
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-rodape="" className="block">
              Pedro Borela
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-rodape="" data-numero="" className="block [font-variant-numeric:tabular-nums]">
              000
            </span>
          </span>
        </div>
        <div data-trilho="" className="mx-auto mt-[clamp(14px,2vw,22px)] h-px w-full max-w-site bg-pb-linha">
          <div data-barra="" className="h-full origin-left scale-x-0 bg-pb-texto" />
        </div>
      </div>
      <span className="sr-only">Carregando pedroborela.dev</span>
    </div>
  );
};

export default Intro;
