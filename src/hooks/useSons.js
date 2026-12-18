import { useEffect } from 'react';
import { tocar } from '../lib/som';

const ALVO = 'a[href], button, [data-som-passar]';

// Sons por delegação, num lugar só: passar o mouse em link/botão/card toca "passar",
// clicar toca "clique". Um elemento pode pedir outro som com data-som="tema" ou
// calar com data-som="nenhum" (quando o próprio componente toca o som certo).
// data-nota="1.12" transforma o elemento numa tecla: hover e toque tocam essa altura.
export function useSons() {
  useEffect(() => {
    const fino = window.matchMedia('(pointer: fine)');
    // Só conta hover de mouse andando de verdade: a troca de tema e de página recria
    // o elemento sob o cursor parado, e isso não deve tocar som
    let ultimoMovimento = 0;
    let ultimoClique = 0;
    const mexeu = (e) => {
      ultimoMovimento = e.timeStamp;
    };
    const nota = (e) => {
      const letra = e.target instanceof Element ? e.target.closest('[data-nota]') : null;
      if (letra) tocar('letra', { taxa: Number(letra.dataset.nota) });
      return Boolean(letra);
    };
    const sobre = (e) => {
      if (!fino.matches) return;
      if (e.timeStamp - ultimoMovimento > 150) return;
      // Letras do rodapé: cada uma toca a própria nota, mesmo logo depois de um clique
      if (nota(e)) return;
      if (e.timeStamp - ultimoClique < 900) return;
      const el = e.target instanceof Element ? e.target.closest(ALVO) : null;
      if (!el || el.contains(e.relatedTarget)) return;
      if (el.dataset.som === 'nenhum' && !el.hasAttribute('data-som-passar')) return;
      tocar('passar');
    };
    const clique = (e) => {
      ultimoClique = e.timeStamp;
      if (nota(e)) return;
      const el = e.target instanceof Element ? e.target.closest('a[href], button, [data-som]') : null;
      if (!el) return;
      const nome = el.dataset.som;
      if (nome === 'nenhum') return;
      // Link para outra página do site: a cortina já toca "pagina", não soma o clique
      if (el.tagName === 'A' && el.origin === location.origin && el.pathname !== location.pathname) return;
      tocar(nome || 'clique');
    };
    document.addEventListener('pointermove', mexeu, { passive: true });
    document.addEventListener('pointerover', sobre);
    document.addEventListener('click', clique);
    return () => {
      document.removeEventListener('pointermove', mexeu);
      document.removeEventListener('pointerover', sobre);
      document.removeEventListener('click', clique);
    };
  }, []);
}
