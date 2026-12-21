import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap, ScrollTrigger, queueRefresh, matches, FINE, REDUCE } from './lib/gsap';
import { ROUTES, navigate, resolveRoute, usePath } from './lib/router';
import { useMediaQuery } from './hooks/useMediaQuery';
import { LenisContext, useLenis, scrollToTarget } from './hooks/useLenis';
import Cursor from './components/ui/Cursor';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import MarqueeBand from './sections/MarqueeBand';
import Crenca from './sections/Crenca';
import Dor from './sections/Dor';
import Oferta from './sections/Oferta';
import Projects from './sections/Projects';
import OtherProjects from './sections/OtherProjects';
import Processo from './sections/Processo';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Services from './pages/Services';
import Intro from './components/brand/Intro';
import ContatoModal from './components/contato/ContatoModal';
import { ContatoContext } from './components/contato/contexto';
import { useSons } from './hooks/useSons';
import { tocar } from './lib/som';

const App = () => {
  const reduceMotion = useMediaQuery(REDUCE);
  const finePointer = useMediaQuery(FINE);
  const rootRef = useRef(null);
  const pendingHash = useRef(null);
  const cortinaRef = useRef(null);
  useSons();
  const path = resolveRoute(usePath());

  // Tela de carregamento com a assinatura da logo: uma vez por sessão e nunca com movimento reduzido.
  // Quando ela roda, a estrela do topo já entra desenhada; sem ela, o topo desenha a estrela.
  const [intro, setIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia(REDUCE).matches) return false;
    try {
      return sessionStorage.getItem('pb-intro') !== '1';
    } catch {
      return true;
    }
  });
  const introTocou = useRef(intro);

  // Janela de contato: uma só para o site todo, aberta pelos botões de contato (via contexto)
  // e pelo link direto /#contato (bio do Instagram, WhatsApp).
  const [contato, setContato] = useState({ aberto: false, servico: '', quemAbriu: null });
  const abrirContato = useCallback((servico, quemAbriu = null) => {
    setContato((c) => ({ aberto: true, servico: servico ?? c.servico, quemAbriu }));
  }, []);
  const contatoCtx = useMemo(() => ({ abrir: abrirContato }), [abrirContato]);
  const [revealed, setRevealed] = useState(false);
  const lenis = useLenis(!reduceMotion);

  useEffect(() => {
    const html = document.documentElement;
    if (intro) {
      lenis?.stop();
      html.style.overflow = 'hidden';
      return undefined;
    }
    html.style.overflow = '';
    lenis?.start();
    const raf = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(raf);
  }, [intro, lenis]);

  const fimIntro = () => {
    try {
      sessionStorage.setItem('pb-intro', '1');
    } catch {
      /* navegação privada: só não lembra */
    }
    setIntro(false);
  };

  // Link direto /#contato: abre a janela quando a tela de carregamento termina (nunca por cima dela)
  useEffect(() => {
    if (intro) return undefined;
    const verHash = () => {
      if (window.location.hash === '#contato') abrirContato();
    };
    verHash();
    window.addEventListener('hashchange', verHash);
    return () => window.removeEventListener('hashchange', verHash);
  }, [intro, abrirContato]);

  // Recalcula o ScrollTrigger depois de fontes e imagens
  useEffect(() => {
    const root = rootRef.current;
    const onLoad = (e) => {
      if (e.target instanceof HTMLImageElement) queueRefresh();
    };
    root.addEventListener('load', onLoad, true);
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => queueRefresh());
    const timer = setTimeout(() => queueRefresh(), 800);
    return () => {
      root.removeEventListener('load', onLoad, true);
      window.removeEventListener('load', onLoad);
      clearTimeout(timer);
    };
  }, []);

  // Troca de página: volta ao topo e, se o link tinha âncora (ex.: /#projects), rola até ela
  // depois que as seções novas criaram os ScrollTriggers.
  const prevPath = useRef(path);
  useEffect(() => {
    if (prevPath.current === path) return undefined;
    prevPath.current = path;
    const hash = pendingHash.current;
    pendingHash.current = null;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    if (!hash) return undefined;
    const raf = requestAnimationFrame(() => {
      const target = rootRef.current.querySelector(hash);
      if (target) scrollToTarget(lenis, target, 1.4);
    });
    return () => cancelAnimationFrame(raf);
  }, [path, lenis]);

  // Links internos: âncoras rolam com Lenis e caminhos (/servicos, /#oferta) trocam de página sem recarregar
  const onLinkClick = (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!link || link.target === '_blank' || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.hash === '#contato') {
      e.preventDefault();
      abrirContato(undefined, link);
      return;
    }
    const linkPath = resolveRoute(url.pathname.replace(/\/+$/, '') || ROUTES.home);

    if (linkPath !== path) {
      e.preventDefault();
      pendingHash.current = url.hash.length > 1 ? url.hash : null;
      const cortina = cortinaRef.current;
      if (!cortina || matches(REDUCE)) {
        navigate(linkPath + url.hash);
        return;
      }
      // Troca de página com cortina: sobe cobrindo, a página troca por baixo e ela continua subindo
      gsap
        .timeline()
        .add(() => tocar('pagina'))
        .set(cortina, { visibility: 'visible', yPercent: 100 })
        .to(cortina, { yPercent: 0, duration: 0.6, ease: 'expo.inOut' })
        .add(() => navigate(linkPath + url.hash))
        .to(cortina, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '+=0.12')
        .set(cortina, { visibility: 'hidden' });
      return;
    }
    if (url.hash.length < 2) return;
    const target = rootRef.current.querySelector(url.hash);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(lenis, target, 1.6);
  };

  return (
    <LenisContext.Provider value={lenis}>
      <ContatoContext.Provider value={contatoCtx}>
        <div ref={rootRef} onClick={onLinkClick} className="relative min-h-screen overflow-x-clip bg-pb-fundo text-pb-apoio">
          {intro && <Intro onDone={fimIntro} onCortina={() => setRevealed(true)} />}
          <div ref={cortinaRef} aria-hidden="true" className="invisible fixed inset-0 z-[90] bg-pb-texto" />
          {finePointer && !reduceMotion && <Cursor />}
          <Navbar path={path} />
          <main data-fora-da-janela="" className="relative z-[1]">
            {path === ROUTES.services ? (
              <Services revealed={revealed} />
            ) : (
              <>
                <Hero revealed={revealed} logoPronta={introTocou.current} logoEscondida={intro} />
                <MarqueeBand />
                <Crenca />
                <Dor />
                <Oferta />
                <Projects />
                <OtherProjects />
                <Processo numero="06" />
                <About />
                <Contact numero="08" />
              </>
            )}
            <Footer />
          </main>
          <ContatoModal
            aberto={contato.aberto}
            servico={contato.servico}
            onServico={(servico) => setContato((c) => ({ ...c, servico }))}
            quemAbriu={contato.quemAbriu}
            onFechado={() => setContato((c) => ({ ...c, aberto: false }))}
          />
        </div>
      </ContatoContext.Provider>
    </LenisContext.Provider>
  );
};

export default App;
