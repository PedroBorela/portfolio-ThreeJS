import { useCallback, useState } from 'react';

// Tema claro (padrão do kit) ou escuro. O index.html já aplica o salvo antes da página aparecer.
// A troca acontece num círculo que cresce a partir do botão (View Transitions API);
// em navegador sem suporte, ou com movimento reduzido, troca direto.
const CHAVE = 'pb-tema';
const COR_BARRA = { claro: '#F5F7F2', escuro: '#101411' };

const temaAtual = () => (document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro');

const aplicar = (tema) => {
  const root = document.documentElement;
  if (tema === 'escuro') root.dataset.tema = 'escuro';
  else delete root.dataset.tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COR_BARRA[tema]);
  try {
    localStorage.setItem(CHAVE, tema);
  } catch {
    // navegação privada sem localStorage: o tema vale só nesta visita
  }
};

export function useTema() {
  const [tema, setTema] = useState(temaAtual);

  const alternar = useCallback((origem) => {
    const novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduzir) {
      aplicar(novo);
      setTema(novo);
      return;
    }

    // Centro do círculo: o botão que foi clicado (ou o canto de cima, à direita)
    const r = origem?.getBoundingClientRect?.();
    const x = r ? r.left + r.width / 2 : window.innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 40;
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transicao = document.startViewTransition(() => {
      aplicar(novo);
      setTema(novo);
    });
    transicao.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }, []);

  return { tema, alternar };
}
