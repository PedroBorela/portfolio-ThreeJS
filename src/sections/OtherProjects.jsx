import { useRef } from 'react';
import { OTHERS, OTHERS_COPY } from '../constants/portfolio';
import { gsap, useGSAP, revelar, matches, FINE, MOTION } from '../lib/gsap';
import Cabeca from '../components/ui/Cabeca';

const OtherProjects = () => {
  const rootRef = useRef(null);
  const previewRef = useRef(null);
  const previewImgRef = useRef(null);
  const followRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => revelar(rootRef.current));

      // Preview de 380px que segue o mouse (quickTo 0.7s)
      const preview = previewRef.current;
      gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0.6 });
      followRef.current = {
        x: gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3' }),
        y: gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3' }),
      };
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const follow = contextSafe((e) => {
    followRef.current?.x(e.clientX);
    followRef.current?.y(e.clientY);
  });

  const enter = contextSafe((e, img) => {
    const row = e.currentTarget;
    previewImgRef.current.src = img;
    follow(e);
    if (matches(FINE)) {
      gsap.to(previewRef.current, { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
    }
    gsap.to(row.querySelector('[data-row-title]'), { x: 18, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    gsap.to(row.querySelector('[data-row-arrow]'), {
      rotate: 45,
      scale: 1.12,
      backgroundColor: '#8CE63C',
      color: '#101411',
      duration: 0.9,
      ease: 'elastic.out(1,0.4)',
      overwrite: 'auto',
    });
    gsap.to(row.querySelector('[data-row-fill]'), { scaleY: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  });

  const leave = contextSafe((e) => {
    const row = e.currentTarget;
    gsap.set(row.querySelector('[data-row-arrow]'), { clearProps: 'color' });
    gsap.to(previewRef.current, { scale: 0.6, opacity: 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
    gsap.to(row.querySelector('[data-row-title]'), { x: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    gsap.to(row.querySelector('[data-row-arrow]'), {
      rotate: 0,
      scale: 1,
      backgroundColor: 'rgba(0,0,0,0)',
      duration: 0.9,
      ease: 'elastic.out(1,0.4)',
      overwrite: 'auto',
    });
    gsap.to(row.querySelector('[data-row-fill]'), { scaleY: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  });

  return (
    <section ref={rootRef} aria-labelledby="others-title" className="px-gutter pt-[clamp(72px,9vw,120px)]">
      <div
        ref={previewRef}
        aria-hidden="true"
        className="card pointer-events-none fixed left-0 top-0 z-[60] box-content w-[380px] p-1.5 opacity-0"
      >
        <img
          ref={previewImgRef}
          src={OTHERS[0].img}
          alt=""
          loading="lazy"
          className="block aspect-[1600/949] w-full rounded-md object-cover object-top"
        />
      </div>

      <div className="mx-auto max-w-site">
        <Cabeca numero="05">
          <h2 id="others-title" className="m-0 inline font-sans text-[14px] font-medium text-pb-apoio">
            {OTHERS_COPY.titulo}
          </h2>
          <span className="hidden sm:inline"> · {OTHERS_COPY.legenda}</span>
        </Cabeca>
        <div className="mt-8" />
        <div className="border-b border-pb-linha" onMouseMove={follow}>
          {OTHERS.map((project) => (
            <a
              key={project.n}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              data-sobe=""
              onMouseEnter={(e) => enter(e, project.img)}
              onMouseLeave={leave}
              className="relative grid grid-cols-[32px_minmax(0,1fr)_48px] items-center gap-6 overflow-hidden border-t border-pb-linha py-[clamp(18px,2vw,26px)] pr-3 text-pb-texto wide:pr-4 wide:grid-cols-[56px_minmax(0,1fr)_320px_48px]"
            >
              <span data-row-fill="" className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-pb-superficie" />
              <span className="relative text-sm text-pb-apoio tabular-nums">{project.n}</span>
              <span data-row-title="" className="relative block font-display text-[clamp(22px,2.6vw,36px)] font-semibold leading-[1.05] tracking-[-0.03em]">
                {project.title}
              </span>
              <span className="relative hidden text-[15px] text-pb-apoio wide:flex">{project.kind}</span>
              <span
                data-row-arrow=""
                aria-hidden="true"
                className="relative box-content flex h-11 w-11 items-center justify-center justify-self-end rounded-full border border-pb-linha text-pb-texto"
              >
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherProjects;
