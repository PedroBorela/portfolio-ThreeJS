import { useEffect } from 'react';
import { tocar } from '../lib/som';

const ALVO = 'a[href], button, [data-som-passar]';

// Sons por delegação, num lugar só: passar o mouse em link/botão/card toca "passar",
// clicar toca "clique". Um elemento pode pedir outro som com data-som="tema" ou
// calar com data-som="nenhum" (quando o próprio componente toca o som certo).
export function useSons() {
  useEffect(() => {
    const fino = window.matchMedia('(pointer: fine)');
    const sobre = (e) => {
      if (!fino.matches) return;
      const el = e.target instanceof Element ? e.target.closest(ALVO) : null;
      if (!el || el.contains(e.relatedTarget)) return;
      if (el.dataset.som === 'nenhum' && !el.hasAttribute('data-som-passar')) return;
      tocar('passar');
    };
    const clique = (e) => {
      const el = e.target instanceof Element ? e.target.closest('a[href], button, [data-som]') : null;
      if (!el) return;
      const nome = el.dataset.som;
      if (nome === 'nenhum') return;
      tocar(nome || 'clique');
    };
    document.addEventListener('pointerover', sobre);
    document.addEventListener('click', clique);
    return () => {
      document.removeEventListener('pointerover', sobre);
      document.removeEventListener('click', clique);
    };
  }, []);
}
