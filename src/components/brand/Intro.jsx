import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { MARCA, HERO } from '../../constants/portfolio';
import LogoDesenho from './LogoDesenho';
import { tracarEstrela, orbitaEm, logoVazia } from './logoMotion';

// Tela de carregamento (~2,5 s). Reaproveita a animação aprovada da logo:
// - as canetas desenham a estrela (traco() do artifact, acelerado);
// - a órbita é a barra de progresso: a fatia de elipse avança junto com o contador 000→100,
//   que segue o carregamento real (fontes, inclusive a Gorgias, e a página);
// - no 100 o nome é digitado com o cursor verde, um glitch curto, e a cortina sobe
//   enquanto a estrela voa até o lugar dela no topo.
const NOME = 'pedroborela';
const TUDO = `${NOME}.dev`;
const SUJO = '#&0<$A%@!?*/';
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
      const nomeBox = root.querySelector('[data-nome]');
      const m = root.querySelector('[data-m]');
      const d = root.querySelector('[data-d]');
      const cursor = root.querySelector('[data-c]');
      const fantasmas = root.querySelectorAll('[data-fantasma]');
      const numero = root.querySelector('[data-numero]');
      const barra = root.querySelector('[data-barra]');
      const cortina = root.querySelector('[data-cortina]');
      const rodape = root.querySelectorAll('[data-rodape]');

      const inicio = performance.now();
      logoVazia(gsap, svg);
      orbitaEm(svg, 0);

      const escrever = (s) => {
        m.textContent = s.slice(0, NOME.length);
        d.textContent = s.slice(NOME.length);
        fantasmas.forEach((f) => {
          f.textContent = s;
        });
      };
      escrever('');

      // Largura final do nome, para o bloco abrir junto com a digitação (a logo vai sendo empurrada)
      escrever(TUDO);
      const larguraNome = nomeBox.scrollWidth;
      escrever('');
      gsap.set(nomeBox, { width: 0 });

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

        // Nome digitado (o bloco abre na mesma medida)
        const t = { k: 0 };
        s.set(cursor, { opacity: 1 }, 0.22)
          .to(t, { k: TUDO.length, duration: 0.38, ease: 'none', onUpdate: () => escrever(TUDO.slice(0, Math.round(t.k))) }, 0.22)
          .to(nomeBox, { width: larguraNome, duration: 0.38, ease: 'none' }, 0.22);

        // Glitch curto
        const g = { v: 0 };
        s.to(
          g,
          {
            v: 1,
            duration: 0.18,
            ease: 'none',
            onUpdate: () => {
              const forte = Math.sin(g.v * Math.PI);
              const txt = TUDO.split('')
                .map((ch) => (Math.random() < forte * 0.45 ? SUJO[Math.floor(Math.random() * SUJO.length)] : ch))
                .join('');
              m.textContent = txt.slice(0, NOME.length);
              d.textContent = txt.slice(NOME.length);
              const dx = (Math.random() - 0.5) * 14 * forte;
              fantasmas.forEach((f, i) => {
                f.style.opacity = String(0.8 * forte);
                f.style.transform = `translate(${i === 0 ? dx : -dx}px, ${(Math.random() - 0.5) * 4 * forte}px)`;
              });
            },
            onComplete: () => {
              escrever(TUDO);
              fantasmas.forEach((f) => {
                f.style.opacity = '0';
              });
            },
          },
          0.5,
        ).set(cursor, { opacity: 0 }, 0.72);

        // Cortina sobe e a estrela voa até o lugar dela no topo
        s.addLabel('voo', 0.68)
          .to(nomeBox, { yPercent: -120, opacity: 0, duration: 0.35, ease: 'power3.in' }, 'voo')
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
        <div className="flex items-center gap-[clamp(14px,2vw,28px)]">
          <div data-intro-logo="" className="relative h-[clamp(120px,18vw,220px)] w-[clamp(120px,18vw,220px)] shrink-0">
            <LogoDesenho className="h-full w-full" />
          </div>
          <div
            data-nome=""
            className="relative overflow-hidden whitespace-nowrap font-display text-[clamp(30px,5.4vw,76px)] font-extrabold leading-none tracking-[-0.03em]"
          >
            <span data-fantasma="" aria-hidden="true" className="absolute left-0 top-0 text-[#ff2a6d] opacity-0" />
            <span data-fantasma="" aria-hidden="true" className="absolute left-0 top-0 text-[#22d3ee] opacity-0" />
            <span className="relative">
              <span data-m="" />
              <span data-d="" className="text-pb-verde" />
              <span data-c="" className="text-pb-slime opacity-0">
                |
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Rodapé: contador grande à esquerda, frase e lugar à direita, linha fina de progresso */}
      <div className="absolute inset-x-0 bottom-0 px-gutter pb-[clamp(20px,3vw,36px)] text-pb-texto">
        <div className="mx-auto flex w-full max-w-site items-end justify-between gap-6">
          <div className="overflow-hidden">
            <span
              data-rodape=""
              data-numero=""
              className="block font-display text-[clamp(64px,12vw,168px)] font-extrabold leading-[0.85] tracking-[-0.05em] [font-variant-numeric:tabular-nums]"
            >
              000
            </span>
          </div>
          <div className="hidden text-right sm:block">
            <span className="block overflow-hidden">
              <span data-rodape="" className="block text-[15px] font-bold">
                {MARCA.bandeira}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-rodape="" className="block text-[15px] text-pb-apoio">
                {HERO.lugar}
              </span>
            </span>
          </div>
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
