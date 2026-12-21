import { useEffect, useRef, useState } from 'react';
import { NAV, NAV_CTA, EMAIL } from '../constants/portfolio';
import { gsap, ScrollTrigger, useGSAP, matches, REDUCE } from '../lib/gsap';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useBrasiliaClock } from '../hooks/useBrasiliaClock';
import { useLenisInstance } from '../hooks/useLenis';
import MagneticButton from '../components/ui/MagneticButton';
import { Assinatura } from '../components/brand/Logo';
import BotaoTema from '../components/ui/BotaoTema';
import BotaoSom from '../components/ui/BotaoSom';
import { tocar } from '../lib/som';
import BotaoContato from '../components/contato/BotaoContato';
import { useContato } from '../components/contato/contexto';

const Navbar = ({ path }) => {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const bgRef = useRef(null);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const menuTl = useRef(null);
  const [open, setOpen] = useState(false);
  const time = useBrasiliaClock('hm');
  const lenis = useLenisInstance();
  const wide = useMediaQuery('(min-width: 1100px)');
  const contato = useContato();

  const { contextSafe } = useGSAP(
    () => {
      // Esconde ao rolar para baixo depois de 500px; ganha fundo a partir de 40px
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          gsap.to(navRef.current, { yPercent: self.direction === 1 && y > 500 ? -140 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
          gsap.to(bgRef.current, { opacity: y > 40 ? 1 : 0, duration: 0.4, overwrite: 'auto' });
        },
      });

      // Menu mobile: cortina em clip-path, links sobem da máscara e o sanduíche vira X
      const menu = menuRef.current;
      const camada = rootRef.current.querySelector('[data-menu-camada]');
      menuTl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          camada,
          { clipPath: 'inset(0% 0% 100% 0%)', visibility: 'hidden' },
          { clipPath: 'inset(0% 0% 0% 0%)', visibility: 'visible', duration: 0.7, ease: 'expo.inOut' },
        )
        .fromTo(
          menu,
          { clipPath: 'inset(0% 0% 100% 0%)', visibility: 'hidden' },
          { clipPath: 'inset(0% 0% 0% 0%)', visibility: 'visible', duration: 0.8, ease: 'expo.inOut' },
          0.12,
        )
        .fromTo('[data-burger="top"]', { y: -3, rotate: 0 }, { y: 0, rotate: 45, duration: 0.5, ease: 'power3.inOut' }, 0)
        .fromTo('[data-burger="bottom"]', { y: 3, rotate: 0 }, { y: 0, rotate: -45, duration: 0.5, ease: 'power3.inOut' }, 0)
        .fromTo(
          gsap.utils.toArray('[data-menu-line]', menu),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 },
          '-=0.35',
        )
        .fromTo(gsap.utils.toArray('[data-menu-foot]', menu), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.06 }, '-=0.7');
    },
    { scope: rootRef },
  );

  // Abre/fecha: anima, trava o scroll e cuida do foco
  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return undefined;
    if (tl.progress() > 0 || open) tocar(open ? 'abrir' : 'fechar');
    if (matches(REDUCE)) tl.progress(open ? 1 : 0).pause();
    else if (open) tl.timeScale(1).play();
    else tl.timeScale(1.4).reverse();

    if (!open) return undefined;
    gsap.to(navRef.current, { yPercent: 0, duration: 0.4, overwrite: 'auto' });
    if (lenis) lenis.stop();
    else document.documentElement.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => menuRef.current?.querySelector('a')?.focus({ preventScroll: true }), 300);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      if (lenis) lenis.start();
      else document.documentElement.style.overflow = '';
    };
  }, [open, lenis]);

  // Ao passar para o layout de desktop o menu do celular fecha
  useEffect(() => {
    if (wide) setOpen(false);
  }, [wide]);

  // Fecha antes da rolagem da âncora (tratada no App): o Lenis precisa voltar a rolar já
  const closeMenu = () => {
    if (!open) return;
    lenis?.start();
    document.documentElement.style.overflow = '';
    setOpen(false);
  };

  // Contato pelo menu do celular: o menu fecha e a janela sobe por cima dele. O foco volta
  // para o botão do menu quando a janela fechar.
  const abrirDoMenu = () => {
    closeMenu();
    contato.abrir(undefined, burgerRef.current);
  };

  // Hover dos links: o texto rola para cima e revela a cópia branca
  const roll = contextSafe((e, yPercent) => {
    gsap.to(e.currentTarget.querySelectorAll('[data-roll]'), { yPercent, duration: 0.45, ease: 'power3.out' });
  });

  // Hover dos links do menu: o nome desliza e os outros recuam
  const deslizar = contextSafe((e, dentro) => {
    const nomes = gsap.utils.toArray('[data-menu-nome]', menuRef.current);
    const este = e.currentTarget.querySelector('[data-menu-nome]');
    gsap.to(este, { x: dentro ? 24 : 0, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
    gsap.to(
      nomes.filter((n) => n !== este),
      { opacity: dentro ? 0.28 : 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' },
    );
  });

  return (
    <div ref={rootRef} data-fora-da-janela="">
      <header ref={navRef} className="fixed inset-x-0 top-0 z-50 px-gutter py-4">
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border-b border-pb-linha bg-pb-fundo/90 opacity-0 backdrop-blur-[12px]"
        />
        <div className="relative mx-auto grid max-w-site grid-cols-[minmax(0,1fr)_auto] items-center gap-4 nav:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <MagneticButton
            href="/#home"
            strength={0.25}
            onClick={closeMenu}
            aria-label="pedroborela.dev, início"
            className="flex items-center justify-self-start whitespace-nowrap"
          >
            <Assinatura className="text-[19px]" iconClass="h-8 w-8" />
          </MagneticButton>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-1 nav:flex"
          >
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.href === path ? 'page' : undefined}
                onMouseEnter={(e) => roll(e, -100)}
                onMouseLeave={(e) => roll(e, 0)}
                className="block px-3 py-2 text-[15px] font-medium text-pb-apoio aria-[current=page]:text-pb-texto"
              >
                <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
                  <span data-roll="" className="block">
                    {link.name}
                  </span>
                  <span data-roll="" aria-hidden="true" className="absolute left-0 top-full block text-pb-texto">
                    {link.name}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 justify-self-end">
            <BotaoSom className="hidden sm:flex" />
            <BotaoTema />
            <BotaoContato
              strength={0.3}
              className="btn btn-slime hidden min-h-0 whitespace-nowrap px-4 py-2.5 text-[15px] wide:inline-flex"
            >
              {NAV_CTA}
            </BotaoContato>
            <button
              ref={burgerRef}
              type="button"
              data-som="nenhum"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-pb-linha text-pb-texto transition-colors hover:border-pb-texto nav:hidden"
            >
              <span aria-hidden="true" className="relative flex h-[18px] w-[18px] items-center justify-center">
                <span data-burger="top" className="absolute h-[1.5px] w-[18px] bg-pb-texto" />
                <span data-burger="bottom" className="absolute h-[1.5px] w-[18px] bg-pb-texto" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div aria-hidden="true" data-menu-camada="" className="invisible fixed inset-0 z-[48] bg-pb-slime [clip-path:inset(0%_0%_100%_0%)] nav:hidden" />
      <div
        ref={menuRef}
        id="mobile-menu"
        data-lenis-prevent=""
        inert={!open}
        className="invisible fixed inset-x-0 top-0 z-[49] h-[100dvh] overflow-y-auto bg-pb-fundo px-gutter pb-[max(24px,env(safe-area-inset-bottom))] pt-24 [clip-path:inset(0%_0%_100%_0%)] nav:hidden"
      >
        <div className="mx-auto flex min-h-full w-full max-w-site flex-col justify-between gap-8 wide:grid wide:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] wide:items-end wide:gap-16">
        <nav aria-label="Menu">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {[...NAV, { name: 'Contato', contato: true }].map((link, i) => {
              // "Contato" abre a janela em vez de levar a uma âncora
              const Tag = link.contato ? 'button' : 'a';
              const props = link.contato
                ? { type: 'button', 'aria-haspopup': 'dialog', 'data-som': 'nenhum', onClick: abrirDoMenu }
                : { href: link.href, onClick: closeMenu, 'aria-current': link.href === path ? 'page' : undefined };
              return (
              <li key={link.name} className="overflow-hidden border-b border-pb-linha">
                <Tag
                  {...props}
                  onMouseEnter={(e) => deslizar(e, true)}
                  onMouseLeave={(e) => deslizar(e, false)}
                  className="group block w-full py-2 text-left"
                >
                  <span data-menu-line="" className="flex items-baseline gap-4">
                    <span className="w-6 shrink-0 text-sm text-pb-apoio tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span data-menu-nome="" className="whitespace-nowrap font-display text-[clamp(30px,min(10.4vw,5.6dvh),64px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-pb-texto wide:text-[clamp(56px,6vw,96px)]">
                      {link.name}
                    </span>
                  </span>
                </Tag>
              </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col gap-6 wide:pb-3">
          {/* O botão de som fica na primeira linha do rodapé do menu: mais embaixo a barra do
              navegador no celular cobria e não dava para desligar */}
          <div data-menu-foot="" className="flex items-center justify-between gap-3 text-[15px] text-pb-apoio">
            <span>
              Manhuaçu, MG · <span className="text-pb-texto tabular-nums">{time}</span>
            </span>
            <span className="flex items-center gap-3 sm:hidden">
              Sons <BotaoSom />
            </span>
          </div>
          <a data-menu-foot="" href={`mailto:${EMAIL}`} className="-mt-3 text-[15px] text-pb-azul transition-colors hover:text-pb-texto">
            {EMAIL}
          </a>
          <button
            type="button"
            data-menu-foot=""
            data-som="nenhum"
            aria-haspopup="dialog"
            onClick={abrirDoMenu}
            className="btn btn-slime w-full"
          >
            {NAV_CTA}
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
