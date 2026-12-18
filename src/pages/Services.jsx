import { useEffect, useRef, useState } from 'react';
import { FEATURED, SERVICES, SERVICOS_PAGINA, OFERTA } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION } from '../lib/gsap';
import MagneticButton from '../components/ui/MagneticButton';
import Contact from '../sections/Contact';
import Processo from '../sections/Processo';
import { LogoIcon } from '../components/brand/Logo';

const byTitle = (title) => FEATURED.find((project) => project.title === title);
const CASES = [...new Set(SERVICES.flatMap((service) => service.cases))].map(byTitle).filter(Boolean);

const ServiceCard = ({ service, onChoose }) => (
  <article
    data-fade=""
    className={`relative flex flex-col overflow-hidden p-card ${
      service.featured ? 'card wide:col-span-3 wide:grid wide:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] wide:gap-x-12' : 'rounded-[12px] border border-pb-linha'
    }`}
  >
    {service.featured && <LogoIcon className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 opacity-[0.07]" />}
    <div className="relative flex flex-col">
      <div className="flex items-center justify-between gap-4 text-sm text-pb-apoio">
        <span className="font-bold text-pb-verde tabular-nums">{service.n}</span>
        {service.featured && (
          <span className="rounded-full bg-pb-slime px-3 py-1 text-[13px] font-bold text-pb-texto">{OFERTA.label}</span>
        )}
      </div>
      <h3
        className={`mb-3 mt-6 font-extrabold leading-[1.08] tracking-[-0.03em] ${
          service.featured ? 'text-[clamp(32px,3.6vw,52px)]' : 'text-[clamp(24px,2.2vw,30px)]'
        }`}
      >
        {service.name}
      </h3>
      <p className="m-0 text-base leading-[1.6] text-pb-apoio [text-wrap:pretty]">{service.tagline}</p>
      <p className="mb-0 mt-5 text-sm leading-[1.6] text-pb-apoio">
        <span className="font-bold text-pb-texto">Ideal para:</span> {service.idealFor}
      </p>
      {service.cases.length > 0 && (
        <p className="mb-0 mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-pb-apoio">
          Exemplos:
          {service.cases.map(byTitle).filter(Boolean).map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-pb-texto underline decoration-pb-slime decoration-2 underline-offset-4 transition-colors hover:text-pb-verde"
            >
              {project.title}
            </a>
          ))}
        </p>
      )}
    </div>
    <div className="relative mt-7 flex flex-col">
      <ul className="m-0 flex list-none flex-col gap-3 border-t border-pb-linha p-0 pt-6 wide:border-t-0 wide:pt-0">
        {service.includes.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-[1.5] text-pb-texto">
            <span aria-hidden="true" className="mt-[6px] h-2 w-2 flex-none rounded-full bg-pb-slime" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <a
          href="#contact"
          onClick={() => onChoose(service.id)}
          className={`btn w-full ${service.featured ? 'btn-slime' : 'btn-linha'}`}
        >
          Quero este serviço<span className="sr-only">: {service.name}</span>
        </a>
      </div>
    </div>
  </article>
);

// Página /servicos: oferta de entrada, o que vem quando o negócio cresce, processo, exemplos e formulário.
const Services = ({ revealed }) => {
  const rootRef = useRef(null);
  const introRef = useRef(null);
  const [service, setService] = useState('');

  useGSAP(
    () => {
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        batchFade(root);
        introRef.current = gsap
          .timeline({ paused: true })
          .fromTo('[data-svc-line]', { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.07 })
          .fromTo('[data-svc-fade]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08 }, '-=0.9');
        return () => {
          introRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (revealed) introRef.current?.play();
  }, [revealed]);

  return (
    <div ref={rootRef}>
      <section className="relative px-gutter pb-[clamp(56px,7vw,96px)] pt-[clamp(140px,16vw,200px)]">
        <div className="mx-auto max-w-site">
          <span data-svc-fade="" className="mb-8 block text-sm font-bold uppercase tracking-[0.14em] text-pb-verde">
            Serviços
          </span>
          <h1 className="m-0 text-[clamp(48px,8.4vw,128px)] font-extrabold leading-[0.96] tracking-[-0.05em]">
            {SERVICOS_PAGINA.titulo.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-svc-line="" className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <div className="mt-10 grid grid-cols-1 items-end gap-8 wide:grid-cols-[minmax(0,1fr)_auto]">
            <p data-svc-fade="" className="m-0 max-w-[560px] text-lg leading-[1.6] text-pb-apoio [text-wrap:pretty]">
              {SERVICOS_PAGINA.intro}
            </p>
            <div data-svc-fade="" className="flex flex-wrap items-center gap-3">
              <MagneticButton href="#contact" strength={0.3} className="btn btn-slime">
                Pedir orçamento
              </MagneticButton>
              <MagneticButton href="/#cases" strength={0.3} className="btn btn-linha">
                Ver cases
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <section id="planos" aria-labelledby="planos-title" className="px-gutter">
        <div className="mx-auto max-w-site">
          <div data-fade="" className="mb-6 flex justify-between gap-4 text-sm text-pb-apoio">
            <h2 id="planos-title" className="m-0 font-sans text-sm font-bold uppercase tracking-[0.14em] text-pb-apoio">
              {SERVICOS_PAGINA.labelPlanos}
            </h2>
            <span>{OFERTA.nota}</span>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 wide:grid-cols-3">
            {SERVICES.map((item) => (
              <ServiceCard key={item.id} service={item} onChoose={setService} />
            ))}
          </div>
        </div>
      </section>

      <Processo label={SERVICOS_PAGINA.labelProcesso} id="como-funciona" />

      {CASES.length > 0 && (
        <section aria-labelledby="casos-title" className="px-gutter">
          <div className="mx-auto max-w-site">
            <div data-fade="" className="mb-6 flex justify-between gap-4 text-sm text-pb-apoio">
              <h2 id="casos-title" className="m-0 font-sans text-sm font-bold uppercase tracking-[0.14em] text-pb-apoio">
                {SERVICOS_PAGINA.labelCases}
              </h2>
              <a href="/#cases" className="font-bold text-pb-texto transition-colors hover:text-pb-verde">
                Ver todos
              </a>
            </div>
            <div className="grid grid-cols-1 gap-5 wide:grid-cols-4">
              {CASES.map((project) => (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  data-fade=""
                  data-cursor="Visitar"
                  className="card group block p-2.5"
                >
                  <div className="relative aspect-[1600/949] overflow-hidden rounded-md bg-pb-fundo">
                    <img
                      src={project.img}
                      alt={`Página inicial do site ${project.title}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-1.5 pb-1 pt-4">
                    <span className="block truncate text-[13px] text-pb-apoio">{project.kind}</span>
                    <span className="mt-1 block font-display text-lg font-extrabold text-pb-texto">{project.title}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <Contact
        titleLines={SERVICOS_PAGINA.contatoTitulo}
        intro={SERVICOS_PAGINA.contatoIntro}
        service={service}
        onServiceChange={setService}
        servicesLink={false}
      />
    </div>
  );
};

export default Services;
