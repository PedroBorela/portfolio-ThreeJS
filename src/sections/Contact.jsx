import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { SERVICE_OPTIONS, EMAIL, INSTAGRAM, LINKEDIN, CONTATO, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION } from '../lib/gsap';
import Cabeca from '../components/ui/Cabeca';
import MagneticButton from '../components/ui/MagneticButton';
import SectionTitle from '../components/ui/SectionTitle';
import { Bordao } from '../components/brand/Logo';
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const SOCIALS = [
  { label: `Instagram ${INSTAGRAM.handle}`, href: INSTAGRAM.href, icon: '/assets/instagram.svg', iconClass: 'icone h-1/2 w-1/2' },
  { label: 'LinkedIn', href: LINKEDIN, icon: '/assets/tech/linkedin.svg', iconClass: 'icone h-[44%] w-[44%]' },
];

const FIELD_CLASS =
  'min-h-12 w-full resize-none border-0 border-b border-pb-linha bg-transparent px-0 pb-3 pt-2 text-[clamp(18px,1.6vw,22px)] text-pb-texto outline-none placeholder:text-pb-apoio/50';

// Linha azul que se desenha embaixo do campo com foco (cor de contato)
const LinhaFoco = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-pb-azul transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within:scale-x-100"
  />
);

// Campo do formulário sem caixa: rótulo pequeno em cima, só a linha de baixo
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

const SelectField = ({ label, name, options, ...props }) => (
  <label className="group flex min-w-0 flex-col gap-1">
    <span className="text-[14px] font-bold text-pb-texto">{label}</span>
    <span className="relative block">
      <select name={name} className={`${FIELD_CLASS} cursor-pointer appearance-none pr-10 invalid:text-pb-apoio/50 [&>option]:bg-pb-fundo [&>option]:text-pb-texto`} {...props}>
        <option value="" disabled>
          Selecione uma opção
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      <img
        src="/assets/arrow-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-[135deg] opacity-60 icone"
      />
      <LinhaFoco />
    </span>
  </label>
);

const serviceName = (id) => SERVICE_OPTIONS.find((option) => option.id === id)?.name ?? 'Não informado';

const SUBMIT_LABEL = { idle: 'Enviar mensagem', sending: 'Enviando...', sent: 'Mensagem enviada', error: 'Enviar mensagem' };

// `service`/`onServiceChange` deixam a página de serviços pré-selecionar o serviço pelo card clicado.
const Contact = ({
  label = CONTATO.label,
  titleLines = CONTATO.titulo,
  intro = CONTATO.intro,
  service: controlledService,
  onServiceChange,
  servicesLink = true,
  numero,
}) => {
  const rootRef = useRef(null);
  const formRef = useRef(null);
  const sentTimer = useRef(null);
  const [status, setStatus] = useState('idle');
  const [localService, setLocalService] = useState('');
  const service = controlledService ?? localService;
  const setService = onServiceChange ?? setLocalService;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => revelar(rootRef.current));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useEffect(() => () => clearTimeout(sentTimer.current), []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(formRef.current);
    setStatus('sending');
    clearTimeout(sentTimer.current);

    const done = () => {
      formRef.current.reset();
      setService('');
      setStatus('sent');
      sentTimer.current = setTimeout(() => setStatus('idle'), 5000);
    };

    // Honeypot: o campo fica fora da tela, só robôs preenchem. Finge sucesso e não envia.
    if (data.get('website')) {
      done();
      return;
    }

    const name = String(data.get('name') ?? '').trim();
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
    }
  };

  const sent = status === 'sent';

  return (
    <section ref={rootRef} id="contact" className="relative overflow-hidden px-gutter pb-section-end pt-section">
      <div className="relative mx-auto grid max-w-site grid-cols-1 items-start gap-[clamp(48px,6vw,96px)] wide:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <Cabeca numero={numero}>{label}</Cabeca>
          <SectionTitle lines={titleLines} className="mt-[clamp(24px,3vw,40px)] text-[clamp(48px,7vw,116px)] leading-[0.95] tracking-[-0.05em]" />
          <p data-split="texto" className="mb-0 mt-8 max-w-[460px] text-lg leading-[1.6] text-pb-apoio">
            {intro}
          </p>
          {servicesLink && (
            <a
              href="/servicos"
              data-sobe=""
              className="mt-6 flex w-fit items-center gap-2.5 border-b border-pb-texto pb-1 text-base font-bold text-pb-texto transition-colors hover:border-pb-verde hover:text-pb-verde"
            >
              {CONTATO.linkServicos}
              <img src="/assets/arrow-up.png" alt="" className="icone h-2.5 w-2.5" />
            </a>
          )}
          <div data-sobe="" className="mt-10 flex flex-col gap-6">
            <a
              href={`mailto:${EMAIL}`}
              className="flex w-fit items-center gap-2.5 text-xl font-bold text-pb-azul transition-colors hover:text-pb-texto"
            >
              {EMAIL}
            </a>
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <MagneticButton
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  strength={0.45}
                  className="box-content flex h-[52px] w-[52px] items-center justify-center rounded-full border border-pb-linha bg-pb-superficie"
                >
                  <img src={social.icon} alt="" className={social.iconClass} />
                </MagneticButton>
              ))}
            </div>
            <p className="m-0 mt-4 text-[clamp(24px,2.4vw,32px)] font-extrabold tracking-[-0.03em] text-pb-texto">
              <Bordao texto={MARCA.bordao} />
            </p>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          data-sobe=""
          className="relative flex flex-col gap-9 wide:pt-[clamp(80px,9vw,140px)]"
        >
          <Field label="Nome" name="name" type="text" placeholder="Ex.: Maria Silva" autoComplete="name" required />
          <div className="grid grid-cols-1 gap-9 wide:grid-cols-2 wide:gap-7">
            <Field label="E-mail" name="email" type="email" placeholder="maria@empresa.com" autoComplete="email" required />
            <Field label="WhatsApp" optional name="phone" type="tel" inputMode="tel" placeholder="(33) 99999-9999" autoComplete="tel" />
          </div>
          <SelectField
            label="Serviço"
            name="service"
            options={SERVICE_OPTIONS}
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          />
          <Field
            label="Mensagem"
            name="message"
            multiline
            rows={5}
            placeholder={CONTATO.placeholderMensagem}
            required
          />
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Site
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <MagneticButton
            as="button"
            type="submit"
            strength={0.3}
            disabled={status === 'sending'}
            className="btn btn-slime mt-2 self-start px-8 text-lg disabled:cursor-wait"
          >
            {SUBMIT_LABEL[status]}
            <span className="relative h-3 w-3" aria-hidden="true">
              <img
                src="/assets/arrow-up.png"
                alt=""
                className={`absolute inset-0 h-full w-full brightness-0 ${sent ? 'opacity-0' : 'opacity-100'}`}
              />
              <img src="/assets/tick.svg" alt="" className={`absolute inset-0 h-full w-full brightness-0 ${sent ? 'opacity-100' : 'opacity-0'}`} />
            </span>
          </MagneticButton>
          <div aria-live="polite" className="empty:hidden">
            {sent && <p className="m-0 text-[15px] font-bold text-pb-verde">{CONTATO.enviado}</p>}
            {status === 'error' && (
              <p className="m-0 text-[15px] font-bold text-[#B42318]">{CONTATO.erro}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
