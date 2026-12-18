/** @type {import('tailwindcss').Config} */
// Cores, fontes e medidas do kit "Verde assinatura" (fonte da verdade:
// videos_claude/docs/marca/design-system/assets/tokens.css).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Breakpoint único do protótipo: "wide" é o layout de desktop, o resto é "narrow".
      screens: {
        wide: { raw: '(min-width: 861px) and (min-height: 720px)' },
        // a partir daqui os links do topo cabem em linha; abaixo, o menu em tela cheia
        nav: { raw: '(min-width: 1100px)' },
      },
      fontFamily: {
        // Sora nos títulos, Inter no texto, Gorgias (Adobe Fonts, kit zxr0hwq) só em destaques
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        destaque: ['gorgias', 'Sora', 'serif'],
      },
      // Cada cor lê a variável do tema (index.css): claro é o padrão do kit, escuro é a alternativa.
      colors: {
        pb: {
          fundo: 'rgb(var(--pb-fundo) / <alpha-value>)',
          superficie: 'rgb(var(--pb-superficie) / <alpha-value>)',
          texto: 'rgb(var(--pb-texto) / <alpha-value>)',
          apoio: 'rgb(var(--pb-apoio) / <alpha-value>)',
          linha: 'rgb(var(--pb-linha) / <alpha-value>)',
          sombra: 'rgb(var(--pb-sombra) / <alpha-value>)',
          slime: 'rgb(var(--pb-slime) / <alpha-value>)',
          verde: 'rgb(var(--pb-verde) / <alpha-value>)',
          grafite: 'rgb(var(--pb-grafite) / <alpha-value>)',
          azul: 'rgb(var(--pb-azul) / <alpha-value>)',
          contraste: 'rgb(var(--pb-contraste) / <alpha-value>)',
          sobre: 'rgb(var(--pb-sobre) / <alpha-value>)',
          inv: 'rgb(var(--pb-inv) / <alpha-value>)',
        },
      },
      spacing: {
        gutter: 'clamp(20px,4vw,40px)',
        section: 'clamp(96px,12vw,160px)',
        'section-end': 'clamp(80px,10vw,120px)',
        card: 'clamp(22px,2.6vw,36px)',
      },
      maxWidth: {
        site: '1280px',
      },
    },
  },
  plugins: [],
};
