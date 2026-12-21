import { useEffect, useId, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { SERVICE_OPTIONS, EMAIL, INSTAGRAM, CONTATO } from '../../constants/portfolio';
import { gsap, matches, FINE, REDUCE } from '../../lib/gsap';
import { useLenisInstance, scrollToTarget } from '../../hooks/useLenis';
import { tocar } from '../../lib/som';
import Gaveta from '../ui/Gaveta';
import MagneticButton from '../ui/MagneticButton';

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const J = CONTATO.janela;
// A partir daqui é um painel no centro com duas colunas; abaixo, tela cheia subindo de baixo.
// Só largura (sem altura mínima): em notebook baixo o painel continua no centro e rola por dentro.
const LARGA = '(min-width: 1024px)';
const FOCAVEIS = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, [tabindex="0"]';

const FIELD_CLASS =
  'min-h-12 w-full resize-none border-0 border-b border-pb-linha bg-transparent px-0 pb-3 pt-2 text-[clamp(18px,1.6vw,21px)] text-pb-texto outline-none placeholder:text-pb-apoio/50';

// Linha azul que se desenha embaixo do campo com foco (cor de contato)
const LinhaFoco = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-pb-azul transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within:scale-x-100"
  />
);

// Campo sem caixa: rótulo pequeno em cima, só a linha de baixo
const Field = ({ label, name, multiline = false, optional = false, ...props }) => {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <label className="group flex min-w-0 flex-col gap-1">
      <span className="text-[14px] font-bold text-pb-texto">
        {label}
        {optional && <span className="font-normal text-pb-apoio"> (opcional)</span>}
      </span>
      <span className="relative block">
        <Tag name={name} className={FIELD_CLASS} {...props} />
        <LinhaFoco />
      </span>
    </label>
  );
};

const serviceName = (id) => SERVICE_OPTIONS.find((option) => option.id === id)?.name ?? 'Não informado';
const SUBMIT_LABEL = { idle: 'Enviar mensagem', sending: 'Enviando...', sent: 'Enviar mensagem', error: 'Enviar mensagem' };

const Seta = () => <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 brightness-0" />;

// A janela fica sempre montada (escondida e inerte quando fechada): se a pessoa fechar sem
// querer, o que ela digitou continua lá quando abrir de novo.
const ContatoModal = ({ aberto, servico, onServico, quemAbriu, onFechado }) => {
  const id = useId();
  const rootRef = useRef(null);
  const fundoRef = useRef(null);
  const painelRef = useRef(null);
  const corpoRef = useRef(null);
  const tituloRef = useRef(null);
  const formRef = useRef(null);
  const sucessoRef = useRef(null);
  const erroRef = useRef(null);
  const fechando = useRef(false);
  const abriu = useRef(false);
  const [status, setStatus] = useState('idle');
  const [primeiroNome, setPrimeiroNome] = useState('');
  const lenis = useLenisInstance();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  // `depois`: o que fazer quando a janela terminar de fechar e a página voltar a rolar
  const depoisRef = useRef(null);
  const fechar = (depois) => {
    if (!aberto || fechando.current) return;
    fechando.current = true;
    depoisRef.current = typeof depois === 'function' ? depois : null;
    tocar('fechar');
    const fim = () => {
      gsap.set(rootRef.current, { visibility: 'hidden' });
      setStatus((s) => (s === 'sent' ? 'idle' : s));
      if (window.location.hash === '#contato') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      onFechado();
    };
    const painel = painelRef.current;
    gsap.killTweensOf([painel, fundoRef.current, ...painel.querySelectorAll('[data-janela-item]')]);
    if (matches(REDUCE)) {
      fim();
      return;
    }
    gsap.to(fundoRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' });
    gsap.to(painel, {
      ...(matches(LARGA) ? { y: 40, opacity: 0 } : { yPercent: 100 }),
      duration: 0.38,
      ease: 'expo.in',
      onComplete: fim,
    });
  };

  // Abrir: anima, deixa o resto da página inerte (leitor de tela e Tab só veem a janela),
  // para a rolagem da página e põe o foco no lugar certo.
  useEffect(() => {
    if (!aberto) return undefined;
    abriu.current = true;
    fechando.current = false;
    const root = rootRef.current;
    const painel = painelRef.current;
    const fundo = fundoRef.current;
    const itens = painel.querySelectorAll('[data-janela-item]');
    gsap.killTweensOf([painel, fundo, ...itens]);
    gsap.set([painel, fundo, ...itens], { clearProps: 'transform,opacity,clipPath' });
    gsap.set(root, { visibility: 'visible' });
    corpoRef.current.scrollTop = 0;
    tocar('abrir');
    if (!matches(REDUCE)) {
      gsap.fromTo(fundo, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
      if (matches(LARGA)) {
        gsap.fromTo(
          painel,
          { y: 56, clipPath: 'inset(18% 0% 0% 0% round 12px)' },
          { y: 0, clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 0.75, ease: 'expo.out' },
        );
      } else {
        gsap.fromTo(painel, { yPercent: 100 }, { yPercent: 0, duration: 0.65, ease: 'expo.out' });
      }
      // clearProps no fim: transform deixado no lugar cria uma camada por campo e a lista da gaveta
      // de serviço ficaria por baixo do campo Mensagem
      gsap.fromTo(
        itens,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.04, delay: 0.14, clearProps: 'transform,opacity' },
      );
    }

    const fora = document.querySelectorAll('[data-fora-da-janela]');
    fora.forEach((el) => {
      el.inert = true;
    });
    const html = document.documentElement;
    lenisRef.current?.stop();
    html.style.overflow = 'hidden';

    // Mouse: já no campo Nome. Toque: no título, para o teclado não subir antes de a pessoa ler.
    const alvo = matches(FINE) ? painel.querySelector('input[name="name"]') : tituloRef.current;
    alvo?.focus({ preventScroll: true });

    return () => {
      fora.forEach((el) => {
        el.inert = false;
      });
      html.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [aberto]);

  // Fechou: o foco volta para quem abriu (depois que a página deixou de ser inerte). Se quem abriu
  // estava no menu do celular, que já fechou, volta para o botão do menu.
  useEffect(() => {
    if (aberto || !abriu.current) return;
    if (depoisRef.current) {
      const depois = depoisRef.current;
      depoisRef.current = null;
      depois();
      return;
    }
    const visivel = (el) => el && el.isConnected && el.getClientRects().length > 0;
    const volta =
      quemAbriu && !quemAbriu.closest('#mobile-menu') && visivel(quemAbriu)
        ? quemAbriu
        : document.querySelector('[aria-controls="mobile-menu"]');
    if (visivel(volta)) volta.focus({ preventScroll: true });
  }, [aberto, quemAbriu]);

  // Esc fecha (a gaveta de serviço aberta segura o primeiro Esc) e o Tab circula dentro da janela
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key === 'Escape') {
        if (e.defaultPrevented) return;
        e.preventDefault();
        fechar();
        return;
      }
      if (e.key !== 'Tab') return;
      const lista = [...painelRef.current.querySelectorAll(FOCAVEIS)].filter((el) => el.getClientRects().length > 0);
      if (!lista.length) return;
      const primeiro = lista[0];
      const ultimo = lista[lista.length - 1];
      const atual = document.activeElement;
      const dentro = painelRef.current.contains(atual);
      if (e.shiftKey && (!dentro || atual === primeiro || atual === tituloRef.current)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (!dentro || atual === ultimo)) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  });

  // Depois de enviar: foco na confirmação (e o ✓ se desenha); no erro, foco na mensagem de erro
  useEffect(() => {
    if (status === 'sent') {
      const el = sucessoRef.current;
      el?.focus({ preventScroll: true });
      corpoRef.current.scrollTop = 0;
      if (!matches(REDUCE)) {
        const caixa = painelRef.current.querySelector('[data-sucesso]');
        gsap.fromTo(caixa.querySelector('[data-tique-fundo]'), { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(2.2)' });
        gsap.fromTo(caixa.querySelector('[data-tique]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: 'expo.out', delay: 0.25 });
        gsap.fromTo(caixa.querySelectorAll('[data-sucesso-item]'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.06, delay: 0.15 });
      }
    } else if (status === 'error') {
      erroRef.current?.focus({ preventScroll: false });
    }
  }, [status]);

  // "Ver os cases" da confirmação: na home rola até os cases; em /servicos usa o link da própria
  // página para /#cases, que troca de página com a cortina
  const verCases = (e) => {
    e.preventDefault();
    fechar(() => {
      const alvo = window.location.pathname === '/' ? document.getElementById('cases') : null;
      if (alvo) {
        scrollToTarget(lenisRef.current, alvo, 1.4);
        return;
      }
      const link = document.querySelector('main a[href="/#cases"]');
      if (link) link.click();
      else window.location.assign('/#cases');
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(formRef.current);
    setStatus('sending');

    const name = String(data.get('name') ?? '').trim();
    const done = () => {
      setPrimeiroNome(name.split(/\s+/)[0]?.slice(0, 24) ?? '');
      formRef.current.reset();
      onServico('');
      setStatus('sent');
      tocar('enviado');
    };

    // Honeypot: o campo fica fora da tela, só robôs preenchem. Finge sucesso e não envia.
    if (data.get('website')) {
      done();
      return;
    }

    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim() || 'Não informado';
    const chosen = serviceName(data.get('service'));
    const message = String(data.get('message') ?? '').trim();
    const page = window.location.pathname;

    try {
      if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
        throw new Error('EmailJS não configurado: defina as variáveis VITE_EMAILJS_* no .env');
      }
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          // name/email/title: variáveis do modelo "Contact Us" do EmailJS (o template em uso);
          // from_name/from_email/reply_to: as do modelo antigo, para qualquer template funcionar
          name,
          email,
          title: chosen,
          from_name: name,
          from_email: email,
          reply_to: email,
          phone,
          service: chosen,
          page,
          // Tudo também no {{message}}, para o e-mail ficar completo mesmo se o template mudar
          message: `Nome: ${name}\nE-mail: ${email}\nWhatsApp: ${phone}\nServiço: ${chosen}\nPágina: ${page}\n\n${message}`,
          raw_message: message,
          to_name: 'Pedro',
          to_email: EMAIL,
        },
        { publicKey: EMAILJS.publicKey },
      );
      done();
    } catch (error) {
      console.warn('Falha ao enviar a mensagem:', error);
      setStatus('error');
      tocar('erro');
    }
  };

  const sent = status === 'sent';

  return (
    <div ref={rootRef} className="invisible fixed inset-0 z-[80]" inert={!aberto}>
      <div ref={fundoRef} aria-hidden="true" onClick={fechar} className="absolute inset-0 bg-[#0b0e0c]/60 backdrop-blur-[6px]" />
      <div className="pointer-events-none absolute inset-0 flex justify-center lg:items-center lg:p-8">
        <div
          ref={painelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id}-titulo`}
          aria-describedby={`${id}-intro`}
          className="pointer-events-auto relative flex h-[100dvh] w-full flex-col overflow-hidden bg-pb-fundo lg:h-auto lg:max-h-[min(880px,calc(100dvh-64px))] lg:max-w-[1120px] lg:rounded-[12px] lg:shadow-[0_40px_120px_-40px_rgb(0_0_0/0.6)]"
        >
          {/* Celular: barra fixa no alto com o Fechar sempre à mão. Desktop: só o botão, no canto. */}
          <div className="flex flex-none items-center justify-between gap-4 border-b border-pb-linha px-gutter pb-3 pt-[max(12px,env(safe-area-inset-top))] lg:absolute lg:right-0 lg:top-0 lg:z-10 lg:border-0 lg:p-5">
            <span className="flex items-center gap-2.5 text-[14px] font-medium text-pb-apoio lg:hidden">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-pb-slime" />
              {J.rotulo}
            </span>
            <button
              type="button"
              onClick={fechar}
              data-som="nenhum"
              className="flex min-h-11 items-center gap-2.5 rounded-full border border-pb-linha bg-pb-fundo px-4 text-[15px] font-bold text-pb-texto transition-colors hover:border-pb-texto"
            >
              {J.fechar}
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
              </svg>
            </button>
          </div>

          <div
            ref={corpoRef}
            data-lenis-prevent=""
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[minmax(0,1fr)_auto]"
          >
            {/* Para entender melhor: o que escrever e o que acontece depois */}
            {/* No celular, depois de enviar, a confirmação sobe para o topo (sem rolar para achar o Fechar) */}
            <div className={`px-gutter pt-8 lg:col-start-1 lg:row-start-1 lg:block lg:bg-pb-contraste lg:px-12 lg:pt-12 ${sent ? 'hidden' : ''}`}>
              <span data-janela-item="" className="hidden items-center gap-2.5 text-[14px] font-medium text-pb-sobre/60 lg:flex">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-pb-slime" />
                {J.rotulo}
              </span>
              <h2
                ref={tituloRef}
                id={`${id}-titulo`}
                tabIndex={-1}
                data-janela-item=""
                className="m-0 font-display text-[clamp(34px,9vw,44px)] font-extrabold leading-[1] tracking-[-0.045em] text-pb-texto outline-none lg:mt-6 lg:text-[clamp(38px,3.4vw,52px)] lg:text-pb-sobre"
              >
                {J.titulo}
              </h2>
              <p
                id={`${id}-intro`}
                data-janela-item=""
                className="mb-0 mt-4 max-w-[440px] text-[16px] leading-[1.55] text-pb-apoio [text-wrap:pretty] lg:text-[17px] lg:text-pb-sobre/70"
              >
                {J.intro}
              </p>
              <div data-janela-item="" className="mt-6 lg:mt-12">
                <h3 className="m-0 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-pb-apoio lg:text-pb-sobre/60">
                  {J.passosTitulo}
                </h3>
                <ol className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0 lg:mt-4 lg:block">
                  {J.passos.map((passo, i) => (
                    <li
                      key={passo.titulo}
                      className="flex items-baseline gap-2 lg:grid lg:grid-cols-[36px_minmax(0,1fr)] lg:gap-0 lg:border-t lg:border-pb-sobre/15 lg:py-4"
                    >
                      <span className="font-display text-[13px] font-semibold tabular-nums text-pb-verde lg:text-pb-inv">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <span className="block text-[15px] font-bold text-pb-texto lg:text-pb-sobre">{passo.titulo}</span>
                        <span className="mt-1 hidden text-[14px] leading-[1.5] text-pb-sobre/65 lg:block">{passo.texto}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Formulário (sempre montado, guarda o rascunho) ou a confirmação depois de enviar */}
            <div className="px-gutter pb-10 pt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-12 lg:pb-12 lg:pt-20">
              <form ref={formRef} onSubmit={onSubmit} className={`relative flex-col gap-7 ${sent ? 'hidden' : 'flex'}`}>
                <div data-janela-item="">
                  <Field label="Nome" name="name" type="text" placeholder="Ex.: Maria Silva" autoComplete="name" required />
                </div>
                <div data-janela-item="" className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6">
                  <Field label="E-mail" name="email" type="email" placeholder="maria@empresa.com" autoComplete="email" required />
                  <Field label="WhatsApp" optional name="phone" type="tel" inputMode="tel" placeholder="(33) 99999-9999" autoComplete="tel" />
                </div>
                <div data-janela-item="" className="relative z-[2]">
                  <Gaveta label="Serviço" name="service" options={SERVICE_OPTIONS} value={servico} onChange={onServico} required />
                </div>
                <div data-janela-item="">
                  <Field label="Mensagem" name="message" multiline rows={4} placeholder={CONTATO.placeholderMensagem} required />
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Site
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <div data-janela-item="" className="flex flex-col gap-4">
                  <MagneticButton
                    as="button"
                    type="submit"
                    strength={0.3}
                    disabled={status === 'sending'}
                    className="btn btn-slime w-full px-8 text-lg disabled:cursor-wait sm:w-auto sm:self-start"
                  >
                    {SUBMIT_LABEL[status]}
                    <Seta />
                  </MagneticButton>
                  <div aria-live="polite" className="empty:hidden">
                    {status === 'sending' && <p className="sr-only">Enviando sua mensagem.</p>}
                    {status === 'error' && (
                      <p ref={erroRef} tabIndex={-1} className="m-0 text-[15px] font-bold texto-erro outline-none">
                        {CONTATO.erro}{' '}
                        <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
                          {EMAIL}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </form>

              {sent && (
                <div data-sucesso="" className="flex min-h-full flex-col items-start justify-center gap-6 py-4 lg:py-10">
                  <span data-tique-fundo="" aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-pb-slime">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#101411" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path data-tique="" d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" strokeDasharray="1" strokeDashoffset="0" />
                    </svg>
                  </span>
                  <h3
                    ref={sucessoRef}
                    tabIndex={-1}
                    data-sucesso-item=""
                    className="m-0 font-display text-[clamp(32px,3.4vw,50px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-pb-texto outline-none [text-wrap:balance]"
                  >
                    {J.enviadoTitulo}
                    {primeiroNome ? `, ${primeiroNome}` : ''}!
                  </h3>
                  <p data-sucesso-item="" className="m-0 max-w-[440px] text-lg leading-[1.55] text-pb-apoio">
                    {J.enviadoTexto}
                  </p>
                  {/* No desktop os passos seguem na coluna escura; no celular eles vêm aqui */}
                  <div data-sucesso-item="" className="w-full lg:hidden">
                    <h4 className="m-0 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-pb-apoio">{J.passosTitulo}</h4>
                    <ol className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
                      {J.passos.map((passo, i) => (
                        <li key={passo.titulo} className="flex items-baseline gap-2 text-[15px] font-bold text-pb-texto">
                          <span className="font-display text-[13px] font-semibold tabular-nums text-pb-verde">{String(i + 1).padStart(2, '0')}</span>
                          {passo.titulo}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div data-sucesso-item="" className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <button type="button" onClick={fechar} data-som="nenhum" className="btn btn-slime px-8">
                      {J.fechar}
                    </button>
                    <a href="/#cases" onClick={verCases} data-som="nenhum" className="btn btn-linha px-8">
                      {J.verCases}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Outros canais: no celular depois do formulário, no desktop embaixo da coluna escura */}
            <div className="border-t border-pb-linha px-gutter pb-[max(32px,env(safe-area-inset-bottom))] pt-6 lg:col-start-1 lg:row-start-2 lg:border-0 lg:bg-pb-contraste lg:px-12 lg:pb-12 lg:pt-8">
              <p data-janela-item="" className="m-0 text-[14px] text-pb-apoio lg:text-pb-sobre/60">
                {J.alternativa}
              </p>
              <div data-janela-item="" className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[16px] font-bold">
                <a href={`mailto:${EMAIL}`} className="text-pb-azul transition-colors hover:text-pb-texto lg:text-pb-inv lg:hover:text-pb-sobre">
                  {EMAIL}
                </a>
                <a
                  href={INSTAGRAM.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-pb-texto transition-colors hover:text-pb-verde lg:text-pb-sobre lg:hover:text-pb-inv"
                >
                  {INSTAGRAM.handle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContatoModal;
