import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Breakpoints e preferências usados com gsap.matchMedia()
export const WIDE = '(min-width: 861px) and (min-height: 720px)';
export const NARROW = '(max-width: 860px), (max-height: 719px)';
export const REDUCE = '(prefers-reduced-motion: reduce)';
export const MOTION = '(prefers-reduced-motion: no-preference)';
export const FINE = '(pointer: fine)';

export const matches = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches;

// Entradas da página, por tipo de elemento (nada de "tudo aparecendo igual"):
// - [data-split]: título ou parágrafo dividido em linhas, cada linha sobe de dentro da sua máscara;
// - [data-traco]: linha fina que se desenha da esquerda para a direita;
// - [data-cortina]: imagem revelada por uma cortina de baixo para cima, com a foto assentando (scale 1.25→1);
// - [data-sobe]: peças pequenas (botões, listas curtas) que sobem um pouco.
export function revelar(scope) {
  gsap.utils.toArray('[data-split]', scope).forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => {
        // Folga na máscara para não cortar acento, ascendente (f, l, S) nem descendente (g, p)
        self.masks?.forEach((m) => {
          m.style.paddingBlock = '0.14em';
          m.style.marginBlock = '-0.14em';
        });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: el.dataset.split === 'texto' ? 1 : 1.2,
          ease: 'expo.out',
          stagger: el.dataset.split === 'texto' ? 0.05 : 0.09,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      },
    });
  });
  gsap.utils.toArray('[data-traco]', scope).forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      { scaleX: 1, transformOrigin: 'left center', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 94%', once: true } },
    );
  });
  gsap.utils.toArray('[data-cortina]', scope).forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
    if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.15);
  });
  const sobe = gsap.utils.toArray('[data-sobe]', scope);
  if (sobe.length) {
    gsap.set(sobe, { y: 28, opacity: 0 });
    ScrollTrigger.batch(sobe, {
      start: 'top 94%',
      once: true,
      onEnter: (lote) => gsap.to(lote, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
    });
  }
}

// Pulo elástico das letras (hero e footer)
export function letterBounce(el) {
  if (el._bounce) return;
  el._bounce = gsap
    .timeline({ onComplete: () => { el._bounce = null; } })
    .to(el, { yPercent: -16, scaleY: 1.06, duration: 0.2, ease: 'power2.out' })
    .to(el, { yPercent: 0, scaleY: 1, duration: 1.1, ease: 'elastic.out(1,0.28)' });
}

// Debounce do ScrollTrigger.refresh() (imagens, fontes, acordeão)
let refreshTimer;
export function queueRefresh(delay = 200) {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), delay);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
