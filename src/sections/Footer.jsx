import { useEffect, useRef } from 'react';
import { gsap, useGSAP, letterBounce, MOTION } from '../lib/gsap';
import { useBrasiliaClock } from '../hooks/useBrasiliaClock';
import { useLenisInstance, scrollToTarget } from '../hooks/useLenis';
import MagneticButton from '../components/ui/MagneticButton';
import { EMAIL, MARCA } from '../constants/portfolio';
import { Bordao, LogoIcon } from '../components/brand/Logo';

// A assinatura em letras grandes; o ".dev" acende em verde legível
const cor = (nome) => `rgb(${getComputedStyle(document.documentElement).getPropertyValue(nome).trim().split(/\s+/).join(',')})`;
const WORDS = [
  { t: 'pedroborela', verde: false, inicio: 0 },
  { t: '.dev', verde: true, inicio: 11 },
];
// O nome é um teclado: uma nota por letra, subindo na escala pentatônica (em semitons).
// Começa bem abaixo porque o chime original já é agudo (~4 kHz)
const ESCALA = [-26, -24, -22, -19, -17, -14, -12, -10, -7, -5, -2, 0, 2, 5, 7];
const nota = (i) => (2 ** (ESCALA[i] / 12)).toFixed(4);

const Footer = () => {
  const rootRef = useRef(null);
  const nameRef = useRef(null);
  const time = useBrasiliaClock('hm');
  const lenis = useLenisInstance();

  // O nome ocupa a largura toda sem nunca cortar: mede em 100px e escala até caber na linha
  useEffect(() => {
    const el = nameRef.current;
    if (!el) return undefined;
    const ajustar = () => {
      const largura = el.parentElement.clientWidth;
      el.style.fontSize = '100px';
      const natural = el.scrollWidth;
      if (natural) el.style.fontSize = `${Math.floor((100 * largura * 0.995) / natural)}px`;
    };
    ajustar();
    const ro = new ResizeObserver(ajustar);
    ro.observe(el.parentElement);
    document.fonts?.ready.then(ajustar);
    return () => ro.disconnect();
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // O nome sobe de baixo, letra por letra, junto com a rolagem até o fim da página
        gsap.fromTo(
          gsap.utils.toArray('[data-foot-letter]', nameRef.current),
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: 'power2.out',
            stagger: 0.03,
            scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  // Hover: a letra troca de cor e volta, com o pulo elástico
  const fillLetter = contextSafe((e) => {
    const letter = e.currentTarget;
    letterBounce(letter);
    // Pisca na outra cor e volta para a do tema (clearProps devolve a classe)
    gsap.fromTo(letter, { color: '#8CE63C' }, { color: cor(letter.dataset.verde ? '--pb-verde' : '--pb-texto'), duration: 1.2, ease: 'power2.out', overwrite: 'auto', clearProps: 'color' });
  });

  return (
    <footer ref={rootRef} className="relative border-t border-pb-linha px-gutter pb-6 pt-10">
      <div className="mx-auto max-w-site">
        <div className="flex flex-wrap items-center justify-between gap-5 text-[15px] text-pb-apoio">
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${EMAIL}`} className="text-pb-azul transition-colors hover:text-pb-texto">
              {EMAIL}
            </a>
            <span aria-hidden="true">|</span>
            <a href="/servicos" className="text-pb-texto transition-colors hover:text-pb-verde">
              Serviços
            </a>
            <span aria-hidden="true">|</span>
            <span>
              Manhuaçu, MG · <span className="tabular-nums">{time}</span>
            </span>
          </div>
          <MagneticButton
            as="button"
            type="button"
            strength={0.3}
            onClick={() => scrollToTarget(lenis, 0, 2)}
            className="flex items-center gap-2.5 rounded-md border border-pb-linha bg-pb-superficie px-4 py-2.5 text-[15px] text-pb-texto"
          >
            Voltar ao topo <img src="/assets/arrow-up.png" alt="" className="h-2.5 w-2.5 -rotate-45 icone" />
          </MagneticButton>
        </div>

        <div
          ref={nameRef}
          aria-hidden="true"
          className="mb-5 mt-[clamp(40px,6vw,72px)] flex w-max select-none items-end overflow-hidden pb-[0.04em] pr-[0.06em] font-display text-[100px] font-extrabold leading-[0.95] tracking-[-0.05em]"
        >
          {WORDS.map((word) => (
            <span key={word.t} className="contents">
              {word.t.split('').map((letter, i) => (
                <span
                  key={i}
                  data-foot-letter=""
                  data-nota={nota(word.inicio + i)}
                  onMouseEnter={fillLetter}
                  onClick={fillLetter}
                  data-verde={word.verde || undefined}
                  className={`inline-block ${word.verde ? 'text-pb-verde' : 'text-pb-texto'}`}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-pb-apoio">
          <span className="flex items-center gap-2">
            <LogoIcon className="h-5 w-5" />© 2026 Pedro Borela. Todos os direitos reservados
          </span>
          <Bordao texto={MARCA.bordao} className="text-base font-extrabold text-pb-texto" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
