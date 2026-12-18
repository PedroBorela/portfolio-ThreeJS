import { useEffect } from 'react';
import { tocar } from '../lib/som';

// Um "pop" quando cada card entra na tela, só indo para a frente (rolando para baixo, ou
// para a direita na faixa horizontal dos cases). Cada card toca uma vez por visita.
// Cards que chegam juntos (a grade de serviços) tocam em fila, com a nota subindo.
const NOTAS = [1, 1.12, 1.26, 1.5];
const INTERVALO = 110; // ms entre um pop e o próximo da fila

export function useSomAoAparecer(rootRef, seletor = '[data-som-aparecer]') {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const alvos = [...root.querySelectorAll(seletor)];
    if (!alvos.length) return undefined;

    let nota = 0;
    let fila = 0;
    let liberado = false; // o que já está na tela quando a página abre não toca
    const timers = [];
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          const r = e.boundingClientRect;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          // Chegou por baixo ou pela direita: é o visitante avançando
          const avancando = r.top > vh * 0.45 || r.left > vw * 0.45;
          if (!liberado || !avancando) return;
          io.unobserve(e.target);
          // Depois de uma pausa a escala recomeça do grave
          if (performance.now() - fila > 1200) nota = 0;
          const espera = Math.max(0, fila - performance.now());
          fila = performance.now() + espera + INTERVALO;
          const taxa = NOTAS[nota % NOTAS.length];
          nota += 1;
          timers.push(setTimeout(() => tocar('card', { taxa }), espera));
        });
        liberado = true;
      },
      { threshold: 0.3 },
    );
    alvos.forEach((a) => io.observe(a));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [rootRef, seletor]);
}
