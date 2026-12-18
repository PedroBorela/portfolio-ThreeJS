import { useRef } from 'react';
import { OFERTA } from '../constants/portfolio';
import { gsap, useGSAP, batchFade, MOTION } from '../lib/gsap';
import MagneticButton from '../components/ui/MagneticButton';
import SectionTitle from '../components/ui/SectionTitle';
import { LogoIcon } from '../components/brand/Logo';

// Oferta de entrada (site + perfil no Google) em destaque e, ao lado, o que vem quando o negócio cresce.
const Oferta = () => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => batchFade(rootRef.current));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="oferta" className="px-gutter pb-section-end pt-section">
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-1 items-end gap-8 wide:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <div>
            <span data-fade="" className="mb-5 block text-sm font-bold uppercase tracking-[0.14em] text-pb-verde">
              {OFERTA.label}
            </span>
            <SectionTitle lines={OFERTA.titulo} className="text-[clamp(40px,5.4vw,80px)] leading-[1.02] tracking-[-0.04em]" />
          </div>
          <p data-fade="" className="m-0 text-[17px] leading-[1.65] text-pb-apoio [text-wrap:pretty]">
            {OFERTA.intro}
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 wide:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <article data-fade="" className="card relative overflow-hidden p-[clamp(28px,4vw,52px)]">
            <LogoIcon className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-[0.07]" />
            <span className="relative inline-flex rounded-full bg-pb-slime px-3 py-1 text-[13px] font-bold text-pb-texto">
              {OFERTA.publico}
            </span>
            <h3 className="relative mb-3 mt-6 text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
              {OFERTA.nome}
            </h3>
            <p className="relative m-0 max-w-[520px] text-[17px] leading-[1.6] text-pb-apoio">{OFERTA.resumo}</p>
            <ul className="relative mb-0 mt-8 flex list-none flex-col gap-3.5 border-t border-pb-linha p-0 pt-7">
              {OFERTA.inclui.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-[1.5] text-pb-texto">
                  <span aria-hidden="true" className="mt-[7px] h-2.5 w-2.5 flex-none rounded-full bg-pb-slime ring-2 ring-pb-verde/20" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <MagneticButton href="#contact" strength={0.25} className="btn btn-slime">
                {OFERTA.cta}
                <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 brightness-0" />
              </MagneticButton>
              <span className="text-sm text-pb-apoio">{OFERTA.nota}</span>
            </div>
          </article>

          <div data-fade="" className="flex flex-col gap-4">
            <span className="text-sm font-bold uppercase tracking-[0.14em] text-pb-apoio">{OFERTA.cresceLabel}</span>
            {OFERTA.cresce.map((item) => (
              <div key={item.titulo} className="rounded-[12px] border border-pb-linha p-6">
                <h3 className="m-0 text-xl font-semibold tracking-[-0.02em]">{item.titulo}</h3>
                <p className="mb-0 mt-2 text-[15px] leading-[1.6] text-pb-apoio">
                  {item.texto}
                  {item.exemplo && <span className="text-pb-texto"> Exemplo: {item.exemplo}.</span>}
                </p>
              </div>
            ))}
            <a
              href="/servicos"
              className="mt-1 flex w-fit items-center gap-2.5 border-b border-pb-texto pb-1 text-base font-bold text-pb-texto transition-colors hover:border-pb-verde hover:text-pb-verde"
            >
              {OFERTA.linkServicos}
              <img src="/assets/arrow-up.png" alt="" className="h-2.5 w-2.5 brightness-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Oferta;
