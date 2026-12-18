import { STAR } from './logoPaths';


// Porte direto da animação aprovada da logo (artifact "Animação do logo Pedro Borela", GSAP):
// "Órbita com traço" (duas canetas de luz desenham a estrela, ela preenche, a órbita verde é varrida
// por uma fatia de elipse) e "Assinatura com traço" (o nome é digitado com o cursor verde).
// Constantes, tempos e eases são os do original. Só mudou: React, cor da estrela pelo tema (currentColor)
// e a luz do contorno + glitch do nome, que no vídeo aprovado foram feitos na pós.

export const PEDACOS = STAR.split(/(?=M)/).filter((d) => d.trim());

const P1 = -38;
const P2 = 214;
const RX = 470;
const RY = 118;
const ROT = (-42 * Math.PI) / 180;

const ell = (deg, k = 1) => {
  const p = (deg * Math.PI) / 180;
  const x = RX * Math.cos(p) * k;
  const y = RY * Math.sin(p) * k;
  return [x * Math.cos(ROT) - y * Math.sin(ROT), x * Math.sin(ROT) + y * Math.cos(ROT)];
};

const wedge = (end) => {
  const a = P1 - 6;
  const n = Math.max(2, Math.ceil(Math.abs(end - a) / 2));
  let d = 'M0,0';
  for (let i = 0; i <= n; i += 1) {
    const [x, y] = ell(a + ((end - a) * i) / n, 3);
    d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return `${d}Z`;
};

export const CHEIO = 'M-900,-900H900V900H-900Z';



const partes = (svg) => ({
  pl: svg.querySelector('[data-pl]'),
  sf: svg.querySelector('[data-sf]'),
  lines: [...svg.querySelectorAll('[data-ln] path')],
  pens: [...svg.querySelectorAll('[data-pen]')],
  clip: svg.querySelector('[data-orb-clip]'),
  luzes: [...svg.querySelectorAll('[data-luz]')],
});

// Estado inicial (nada desenhado), para a logo pronta não piscar antes da timeline começar.
export function logoVazia(gsap, svg) {
  const r = partes(svg);
  gsap.set(r.sf, { opacity: 0 });
  r.clip.setAttribute('d', 'M0,0Z');
  r.lines.forEach((l) => {
    l.style.strokeDasharray = `0 ${l.getTotalLength() + 10}`;
    l.setAttribute('opacity', '1');
  });
}

// traco() do artifact: as duas canetas desenham o contorno, a estrela preenche e o traço some.
// `ritmo` acelera (2 = metade do tempo) sem mudar a forma do movimento.
export function tracarEstrela(gsap, tl, svg, t0 = 0, ritmo = 1) {
  const r = partes(svg);
  gsap.set(r.sf, { opacity: 0 });
  gsap.set(r.lines, { opacity: 1 });
  const p = { d: 0 };
  const L = r.lines.map((l) => l.getTotalLength());
  const upd = () =>
    r.lines.forEach((l, i) => {
      l.style.strokeDasharray = `${L[i] * p.d} ${L[i] + 10}`;
      const pt = l.getPointAtLength(L[i] * p.d);
      gsap.set(r.pens[i], { x: pt.x, y: pt.y, opacity: p.d > 0 && p.d < 1 ? 1 : 0 });
    });
  upd();
  const k = 1 / ritmo;
  tl.to(p, { d: 1, duration: 1.15 * k, ease: 'power3.inOut', onUpdate: upd }, t0)
    .to(r.sf, { opacity: 1, duration: 0.65 * k, ease: 'power2.out' }, t0 + 0.85 * k)
    .to(r.lines, { opacity: 0, duration: 0.4 * k }, t0 + 1.5 * k);
  return t0 + 1.9 * k;
}

// Recorte da órbita em `p` (0 = nada, 1 = inteira): a mesma fatia de elipse do orbit() do artifact.
export function orbitaEm(svg, p) {
  const clip = svg.querySelector('[data-orb-clip]');
  if (p >= 1) clip.setAttribute('d', CHEIO);
  else if (p <= 0) clip.setAttribute('d', 'M0,0Z');
  else clip.setAttribute('d', wedge(P1 + (P2 - P1) * p));
}

// "Órbita com traço", igual ao artifact: traco() + orbit() + pulse(). Coloca tudo em `tl` a partir de `t0`.
export function tracarLogo(gsap, tl, svg, t0 = 0) {
  const r = partes(svg);
  tracarEstrela(gsap, tl, svg, t0);

  // orbit()
  const o = { p: 0 };
  orbitaEm(svg, 0);
  tl.to(o, { p: 1, duration: 1.05, ease: 'power3.inOut', onUpdate: () => orbitaEm(svg, o.p) }, t0 + 1.35);

  // pulse()
  tl.to(
    r.pl,
    { keyframes: [{ scale: 1.04 }, { scale: 1 }], duration: 0.6, ease: 'sine.inOut', transformOrigin: '50% 50%' },
    t0 + 2.4,
  );

  // Luz do contorno, logo depois do pulso (como no vídeo "brilho contorno")
  if (r.luzes.length) {
    const u = { v: 0 };
    const mover = () =>
      r.luzes.forEach((l, i) => l.setAttribute('stroke-dashoffset', String(i === 0 ? -u.v : u.v - 0.5)));
    mover();
    tl.to(r.luzes, { opacity: 0.95, duration: 0.25 }, t0 + 2.45)
      .to(u, { v: 1, duration: 1.6, ease: 'power1.inOut', onUpdate: mover }, t0 + 2.45)
      .to(r.luzes, { opacity: 0, duration: 0.45 }, t0 + 3.6);
  }
  return t0 + 3;
}

// Logo pronta, sem animação.
export function logoPronta(gsap, svg) {
  const r = partes(svg);
  r.clip.setAttribute('d', CHEIO);
  gsap.set(r.sf, { opacity: 1 });
  gsap.set([...r.lines, ...r.pens, ...r.luzes], { opacity: 0 });
}

// Luz contínua no contorno depois do desenho (hero).
export function luzContinua(gsap, svg, volta = 6) {
  const r = partes(svg);
  const u = { v: 0 };
  const pos = (i) => (i === 0 ? u.v : (1.5 - u.v) % 1);
  const mover = () => r.luzes.forEach((l, i) => l.setAttribute('stroke-dashoffset', String(-pos(i))));
  const tl = gsap.timeline({ paused: true });
  tl.to(r.luzes, { opacity: 0.9, duration: 0.6 }, 0).to(
    u,
    { v: 1, duration: volta, ease: 'none', repeat: -1, onUpdate: mover },
    0,
  );
  return { tl };
}
