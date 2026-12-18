import { useEffect, useRef } from 'react';
import { gsap, useGSAP, MOTION, REDUCE } from '../../lib/gsap';
import LogoDesenho from './LogoDesenho';
import { tracarLogo, logoPronta, logoVazia, luzContinua } from './logoMotion';

// Estrela grande do topo: a "Órbita com traço" aprovada (porte do artifact), depois uma luz verde
// percorrendo o contorno, um brilho que respira em volta e faíscas saindo da cabeça da luz.
// `pronta`: a tela de carregamento já desenhou a logo, então aqui ela já entra desenhada.
const LogoAnimada = ({ play, pronta = false, className = '' }) => {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const canvasRef = useRef(null);
  const startRef = useRef(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const canvas = canvasRef.current;
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        logoVazia(gsap, svg);
        const luz = luzContinua(gsap, svg);
        const faiscas = criarFaiscas(canvas, svg, luz.cabecas);
        let tl = null;

        startRef.current = () => {
          if (tl) return;
          tl = gsap.timeline();
          if (pronta) {
            logoPronta(gsap, svg);
            tl.add(() => {
              luz.tl.play();
              faiscas.ligar();
            }, 0.2);
          } else {
            const fim = tracarLogo(gsap, tl, svg, 0.1);
            tl.add(() => {
              luz.tl.play();
              faiscas.ligar();
            }, fim + 1.3);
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
          faiscas.destruir();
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
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-[-15%] h-[130%] w-[130%]" />
    </div>
  );
};

export default LogoAnimada;

// Faíscas de fogo: riscos curtos que nascem na cabeça das duas luzes do contorno, caem com gravidade
// e esfriam de branco → amarelo → laranja → vermelho. Pausam fora da tela e com a aba escondida.
function criarFaiscas(canvas, svg, cabecas) {
  const ctx = canvas.getContext('2d');
  const parts = [];
  let raf = 0;
  let ligado = false;
  let visivel = true;
  let ultimo = 0;
  let acumulado = 0;
  let w = 0;
  let h = 0;
  let dpr = 1;

  const medir = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
  };

  const cor = (t) => {
    // t: 0 (acabou de nascer) → 1 (apagando)
    if (t < 0.15) return [255, 250, 225];
    if (t < 0.4) return [255, 214, 90];
    if (t < 0.7) return [255, 140, 40];
    return [220, 60, 30];
  };

  const emitir = (n) => {
    const m = svg.getScreenCTM();
    if (!m) return;
    const r = canvas.getBoundingClientRect();
    const pt = svg.createSVGPoint();
    cabecas().forEach((c) => {
      pt.x = c.x;
      pt.y = c.y;
      const s = pt.matrixTransform(m);
      const x = s.x - r.left;
      const y = s.y - r.top;
      for (let i = 0; i < n; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const v = 90 + Math.random() * 220;
        parts.push({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 60,
          vida: 0,
          dura: 0.45 + Math.random() * 0.6,
          larg: 1.4 + Math.random() * 1.8,
        });
      }
    });
    if (parts.length > 400) parts.splice(0, parts.length - 400);
  };

  const quadro = (agora) => {
    raf = 0;
    const dt = Math.min(0.05, (agora - (ultimo || agora)) / 1000);
    ultimo = agora;
    acumulado += dt * 42;
    const n = Math.floor(acumulado);
    if (n > 0) {
      acumulado -= n;
      emitir(n);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // no escuro as faíscas somam luz; no claro, 'lighter' apagaria o branco
    ctx.globalCompositeOperation = document.documentElement.dataset.tema === 'escuro' ? 'lighter' : 'source-over';
    ctx.lineCap = 'round';
    for (let i = parts.length - 1; i >= 0; i -= 1) {
      const p = parts[i];
      p.vida += dt;
      const t = p.vida / p.dura;
      if (t >= 1) {
        parts.splice(i, 1);
        continue;
      }
      p.vy += 320 * dt;
      p.vx *= 1 - 1.6 * dt;
      p.vy *= 1 - 1.6 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const [cr, cg, cb] = cor(t);
      const a = 1 - t;
      const cauda = 0.05;
      // halo largo e fraco + núcleo fino: dá o "calor" sem shadowBlur
      ctx.strokeStyle = `rgba(${cr},${Math.max(0, cg - 60)},${Math.max(0, cb - 40)},${a * 0.28})`;
      ctx.lineWidth = p.larg * 3.2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * cauda, p.y - p.vy * cauda);
      ctx.stroke();
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},${a})`;
      ctx.lineWidth = p.larg * (1 - t * 0.5);
      ctx.stroke();
    }
    if (ligado && visivel && !document.hidden) raf = requestAnimationFrame(quadro);
  };

  const rodar = () => {
    if (raf || !ligado || !visivel || document.hidden) return;
    ultimo = 0;
    raf = requestAnimationFrame(quadro);
  };

  const ro = new ResizeObserver(medir);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    rodar();
  });
  io.observe(canvas);
  const aba = () => rodar();
  document.addEventListener('visibilitychange', aba);
  medir();

  return {
    ligar() {
      ligado = true;
      rodar();
    },
    destruir() {
      ligado = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', aba);
    },
  };
}
