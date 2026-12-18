import { useRef } from 'react';
import { useSomAoAparecer } from '../hooks/useSomAoAparecer';
import { FEATURED, CASES } from '../constants/portfolio';
import { gsap, ScrollTrigger, useGSAP, revelar, WIDE, NARROW, REDUCE } from '../lib/gsap';
import SectionTitle from '../components/ui/SectionTitle';
import Cabeca from '../components/ui/Cabeca';
import { useTilt } from '../hooks/useTilt';

const pad = (n) => String(n).padStart(2, '0');

// Um case: a imagem grande, sem moldura de navegador; o cursor vira "Ver funcionando".
const ProjectCard = ({ project, index }) => {
  // O card inclina para longe do mouse, como um ímã empurrando para trás
  const tiltRef = useTilt(4);
  return (
    <article data-card="" data-som-aparecer="" className="project-card relative flex-none">
      <a
        ref={tiltRef}
        href={project.href}
        target="_blank"
        rel="noreferrer"
        data-cursor={CASES.verProjeto}
        data-card-img=""
        className="group card relative block p-2.5 will-change-transform"
      >
        {/* Barra de navegador com a URL do site no ar */}
        <div className="flex items-center gap-2 px-1 pb-2.5 pt-0.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-pb-linha" />
          <span className="h-2.5 w-2.5 rounded-full bg-pb-linha" />
          <span className="h-2.5 w-2.5 rounded-full bg-pb-slime" />
          <span className="flex min-w-0 flex-1 justify-center">
            <span className="flex items-center gap-1.5 truncate rounded-full bg-pb-fundo px-3.5 py-[5px] text-xs text-pb-apoio">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
                <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
              </svg>
              {project.domain}
            </span>
          </span>
          <img src="/assets/arrow-up.png" alt="" className="icone mr-1.5 h-2.5 w-2.5 opacity-60" />
        </div>
        <div className="relative aspect-[1600/949] overflow-hidden rounded-md bg-pb-fundo">
          {/* O zoom do hover fica neste invólucro; a imagem de dentro é movida só pelo GSAP */}
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <img
              data-shot=""
              src={project.img}
              alt={`Página inicial do site ${project.title}`}
              width="1600"
              height="949"
              loading={index < 3 ? 'eager' : 'lazy'}
              decoding="async"
              className="absolute -left-[6%] top-0 h-full w-[112%] max-w-none object-cover object-top"
            />
          </div>
        </div>
      </a>

      <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 gap-y-3 wide:grid-cols-[auto_minmax(0,1fr)_auto]">
        <span className="font-display text-sm font-semibold tabular-nums text-pb-verde">{project.n}</span>
        <div className="min-w-0">
          <h3 className="m-0 text-[clamp(22px,2.2vw,32px)] font-extrabold tracking-[-0.03em]">{project.title}</h3>
          <p className="mb-0 mt-1 text-[14px] text-pb-apoio">
            {project.kind} · {project.domain}
          </p>
        </div>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="col-start-2 row-start-3 flex w-fit items-center gap-2 whitespace-nowrap text-[15px] font-bold text-pb-texto transition-colors hover:text-pb-verde wide:col-start-auto wide:row-start-auto"
        >
          {CASES.verProjeto}
          <span className="sr-only"> {project.title}</span>
          <img src="/assets/arrow-up.png" alt="" className="icone h-3 w-3" />
        </a>
        <p className="col-start-2 m-0 max-w-[620px] text-[15px] leading-[1.55] text-pb-apoio wide:col-span-2 wide:line-clamp-2">
          {project.desc}
        </p>
      </div>
    </article>
  );
};

const Projects = () => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const rolosRef = useRef(null);
  useSomAoAparecer(rootRef);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      const cards = gsap.utils.toArray('[data-card]', root);
      const mm = gsap.matchMedia();

      // Contador 01/06: o número rola dentro da máscara quando o case muda
      const rolar = (i) =>
        gsap.to(rolosRef.current, {
          yPercent: (-100 / FEATURED.length) * i,
          duration: 0.7,
          ease: 'expo.out',
          overwrite: true,
        });

      mm.add({ wide: WIDE, narrow: NARROW, reduce: REDUCE }, (ctx) => {
        const { wide, reduce } = ctx.conditions;
        if (!reduce) revelar(root);
        if (!wide) {
          if (!reduce) {
            cards.forEach((card) => {
              const img = card.querySelector('[data-card-img]');
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    once: true,
                  },
                })
                .fromTo(
                  img,
                  { clipPath: 'inset(100% 0% 0% 0%)' },
                  {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.2,
                    ease: 'expo.inOut',
                  },
                )
                .fromTo(img.querySelector('[data-shot]'), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.1);
            });
          }
          return undefined;
        }

        // Desktop: a seção fica presa e a trilha corre na horizontal
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const horizontal = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            // Sem atraso próprio (o Lenis já suaviza): com atraso, a trilha seguia andando
            // depois do último evento de rolagem e as cortinas paravam a 1% de fechar.
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${dist()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        cards.forEach((card, i) => {
          const img = card.querySelector('[data-card-img]');
          if (!reduce) {
            gsap.fromTo(
              card.querySelector('[data-shot]'),
              { xPercent: -5 },
              {
                xPercent: 5,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontal,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            );
            // Cortina: a imagem abre da direita para a esquerda conforme chega.
            // Termina com o card a 50% da tela, ou onde ele parar, se a trilha acabar antes
            // (o último card para mais à direita em telas largas e baixas).
            const fimCortina = () => {
              const naTrilha = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
              const paradaFinal = ((naTrilha - dist()) / window.innerWidth) * 100;
              return `left ${Math.max(50, paradaFinal + 1)}%`;
            };
            if (i > 0) {
              gsap.fromTo(
                img,
                { clipPath: 'inset(0% 0% 0% 100%)' },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: horizontal,
                    start: 'left 105%',
                    end: fimCortina,
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
          }
          ScrollTrigger.create({
            trigger: card,
            containerAnimation: horizontal,
            start: 'left 55%',
            end: 'right 55%',
            onToggle: (self) => {
              if (self.isActive) rolar(i);
            },
          });
        });
        return undefined;
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="cases" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 wide:pb-8">
      <div className="mx-auto w-full max-w-site px-gutter">
        <Cabeca numero="04">{CASES.label}</Cabeca>
        <div className="mt-[clamp(24px,3vw,40px)] flex flex-wrap items-end justify-between gap-6">
          <SectionTitle lines={CASES.titulo} className="text-[clamp(40px,5.4vw,84px)] leading-[1] tracking-[-0.045em]" />
          <div className="flex max-w-[400px] flex-col gap-5">
            <p data-split="texto" className="m-0 text-base leading-[1.6] text-pb-apoio">
              {CASES.intro}
            </p>
            <div className="hidden items-center gap-4 text-sm text-pb-apoio wide:flex">
              <span className="flex items-baseline gap-1 font-display tabular-nums">
                <span className="relative block h-[1.2em] overflow-hidden text-[20px] font-semibold leading-[1.2em] text-pb-texto">
                  <span ref={rolosRef} className="block">
                    {FEATURED.map((p) => (
                      <span key={p.n} className="block">
                        {p.n}
                      </span>
                    ))}
                  </span>
                </span>
                / {pad(FEATURED.length)}
              </span>
              <span className="relative h-px flex-1 bg-pb-linha">
                <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-pb-texto" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="project-track flex w-full flex-col gap-[clamp(56px,4vw,72px)] wide:w-max wide:flex-row">
        {FEATURED.map((project, i) => (
          <ProjectCard key={project.n} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
