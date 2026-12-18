import { useCallback, useEffect, useState } from 'react';

// Tema claro (padrão do kit) ou escuro. O index.html já aplica o salvo antes da página aparecer;
// aqui só lemos, trocamos e guardamos a escolha.
const CHAVE = 'pb-tema';
const COR_BARRA = { claro: '#F5F7F2', escuro: '#101411' };

const temaAtual = () => (document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro');

export function useTema() {
  const [tema, setTema] = useState(temaAtual);

  useEffect(() => {
    const root = document.documentElement;
    if (tema === 'escuro') root.dataset.tema = 'escuro';
    else delete root.dataset.tema;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COR_BARRA[tema]);
    try {
      localStorage.setItem(CHAVE, tema);
    } catch {
      // navegação privada sem localStorage: o tema vale só nesta visita
    }
  }, [tema]);

  const alternar = useCallback(() => setTema((t) => (t === 'escuro' ? 'claro' : 'escuro')), []);
  return { tema, alternar };
}
