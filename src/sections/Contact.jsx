import { useRef } from 'react';
import { EMAIL, INSTAGRAM, LINKEDIN, CONTATO, MARCA } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION } from '../lib/gsap';
import Cabeca from '../components/ui/Cabeca';
import MagneticButton from '../components/ui/MagneticButton';
import SectionTitle from '../components/ui/SectionTitle';
import BotaoContato from '../components/contato/BotaoContato';
import { Bordao } from '../components/brand/Logo';

const SOCIALS = [
  { label: `Instagram ${INSTAGRAM.handle}`, href: INSTAGRAM.href, icon: '/assets/instagram.svg', iconClass: 'icone h-1/2 w-1/2' },
  { label: 'LinkedIn', href: LINKEDIN, icon: '/assets/tech/linkedin.svg', iconClass: 'icone h-[44%] w-[44%]' },
];

// Chamada final: o formulário mora na janela de contato; aqui ficam o convite, o botão que abre
// a janela e os outros canais, para quem prefere e-mail ou Instagram.
const Contact = ({ label = CONTATO.label, titleLines = CONTATO.titulo, intro = CONTATO.intro, cta = CONTATO.cta, servicesLink = true, numero }) => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => revelar(rootRef.current));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="contact" className="relative overflow-hidden px-gutter pb-section-end pt-section">
      <div className="relative mx-auto max-w-site">
        <Cabeca numero={numero}>{label}</Cabeca>
        <SectionTitle lines={titleLines} className="mt-[clamp(24px,3vw,40px)] text-[clamp(48px,7vw,116px)] leading-[0.95] tracking-[-0.05em]" />

        <div className="mt-10 grid grid-cols-1 items-end gap-10 wide:grid-cols-[minmax(0,1fr)_auto] wide:gap-16">
          <div>
            <p data-split="texto" className="m-0 max-w-[480px] text-lg leading-[1.6] text-pb-apoio">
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
          </div>
          <div data-sobe="" className="flex flex-col items-start gap-4 wide:items-end">
            <BotaoContato strength={0.35} className="btn btn-slime min-h-[72px] w-full px-10 text-[clamp(18px,1.6vw,22px)] sm:w-auto">
              {cta}
              <img src="/assets/arrow-up.png" alt="" className="h-3.5 w-3.5 brightness-0" />
            </BotaoContato>
            <p className="m-0 max-w-[340px] text-[14px] leading-[1.5] text-pb-apoio wide:text-right">{CONTATO.ctaNota}</p>
          </div>
        </div>

        <span aria-hidden="true" data-traco="" className="mt-[clamp(48px,6vw,88px)] block h-px bg-pb-linha" />
        <div data-sobe="" className="flex flex-col gap-6 pt-8 wide:flex-row wide:items-center wide:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${EMAIL}`} className="text-xl font-bold text-pb-azul transition-colors hover:text-pb-texto">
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
          </div>
          <p className="m-0 text-[clamp(24px,2.4vw,32px)] font-extrabold tracking-[-0.03em] text-pb-texto">
            <Bordao texto={MARCA.bordao} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
