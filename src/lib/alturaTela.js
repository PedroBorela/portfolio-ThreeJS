// Altura da tela "congelada" em --altura-tela.
// No celular a barra do navegador some ao rolar e a tela fica mais alta; em alguns navegadores
// (os de dentro de apps, como Instagram e Google) até o 100svh acompanha essa mudança, e o topo
// do site, que mede a altura da tela, empurrava o título para baixo no meio da rolagem.
// Aqui a altura só é medida de novo quando a largura muda (girar o celular, redimensionar a janela).
export function fixarAlturaTela() {
  const root = document.documentElement;
  let largura = 0;
  const medir = () => {
    // No computador (mouse) segue qualquer mudança da janela; no toque, só quando a largura muda
    const toque = window.matchMedia('(pointer: coarse)').matches;
    if (toque && window.innerWidth === largura) return;
    largura = window.innerWidth;
    root.style.setProperty('--altura-tela', `${window.innerHeight}px`);
  };
  medir();
  window.addEventListener('resize', medir);
}
