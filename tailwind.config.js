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
      },
      fontFamily: {
        // Sora nos títulos, Inter no texto, Gorgias (Adobe Fonts, kit zxr0hwq) só em destaques
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        destaque: ['gorgias', 'Sora', 'serif'],
      },
      colors: {
        pb: {
          fundo: '#F5F7F2', // fundo padrão, claro
          superficie: '#FFFFFF', // cartões
          texto: '#101411', // texto principal, estrela
          apoio: '#4B544D', // texto secundário
          linha: '#DCE2D8', // divisórias e contornos
          sombra: '#E3E8DF', // estrela grande ao fundo
          slime: '#8CE63C', // órbita, marca-texto, botão. Nunca letra sobre o claro
          verde: '#1C7A33', // palavra-chave no texto, ".dev"
          grafite: '#1F2321', // só tecnologia (bastidor)
          azul: '#2F5BEA', // só contato e cliente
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
