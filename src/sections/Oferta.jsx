import { useRef } from 'react';
import { OFERTA } from '../constants/portfolio';
import { gsap, useGSAP, revelar, MOTION } from '../lib/gsap';
import BotaoContato from '../components/contato/BotaoContato';
import SectionTitle from '../components/ui/SectionTitle';
import Cabeca from '../components/ui/Cabeca';

const pad = (n) => String(n).padStart(2, '0');

// Oferta de entrada em destaque: o nome grande, o que inclui numerado entre linhas que se desenham.
// Embaixo, "Quando o negócio cresce" vira uma lista que reage ao passar o mouse, em vez de caixas.
const Oferta = () => {
  const rootRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => revelar(rootRef.current));
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const passar = contextSafe((e, dentro) => {
    const linha = e.currentTarget;
    gsap.to(linha.querySelector('[data-cresce-fundo]'), { scaleY: dentro ? 1 : 0, duration: 0.55, ease: 'expo.out', overwrite: 'auto' });
    gsap.to(linha.querySelector('[data-cresce-titulo]'), { x: dentro ? 16 : 0, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
  });

  return (
    <section ref={rootRef} id="oferta" className="px-gutter pb-section-end pt-section">
      <div className="mx-auto max-w-site">
        <Cabeca numero="03">{OFERTA.label}</Cabeca>

        <div className="mt-[clamp(32px,4vw,56px)] grid grid-cols-1 items-end gap-8 wide:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
          <SectionTitle lines={OFERTA.titulo} className="text-[clamp(40px,5.6vw,88px)] leading-[1] tracking-[-0.045em]" />
          <p data-split="texto" className="m-0 text-[17px] leading-[1.65] text-pb-apoio">
            {OFERTA.intro}
          </p>
        </div>

        {/* A oferta */}
        <div className="mt-[clamp(56px,8vw,120px)] grid grid-cols-1 gap-[clamp(40px,5vw,80px)] wide:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="flex flex-col items-start">
            <span data-sobe="" className="inline-flex rounded-full bg-pb-slime px-3 py-1 text-[13px] font-bold text-[#101411]">
              {OFERTA.publico}
            </span>
            <h3 data-split="" className="mb-0 mt-6 text-[clamp(48px,7vw,116px)] font-extrabold leading-[0.95] tracking-[-0.05em]">
              {OFERTA.nome}
            </h3>
            <p data-split="texto" className="mb-0 mt-7 max-w-[480px] text-[18px] leading-[1.6] text-pb-apoio">
              {OFERTA.resumo}
            </p>
            <div data-sobe="" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BotaoContato servico={OFERTA.servicoId} strength={0.25} className="btn btn-slime">
                {OFERTA.cta}
                <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 brightness-0" />
              </BotaoContato>
              <span className="text-sm text-pb-apoio">{OFERTA.nota}</span>
            </div>
          </div>

          <ol className="m-0 list-none self-end p-0">
            {OFERTA.inclui.map((item, i) => (
              <li key={item} className="relative">
                <span aria-hidden="true" data-traco="" className="absolute inset-x-0 top-0 h-px bg-pb-linha" />
                <div data-sobe="" className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-4 py-5">
                  <span className="font-display text-sm font-semibold tabular-nums text-pb-verde">{pad(i + 1)}</span>
                  <span className="text-[clamp(17px,1.4vw,20px)] leading-[1.45] text-pb-texto">{item}</span>
                </div>
              </li>
            ))}
            <li aria-hidden="true" className="relative h-px">
              <span data-traco="" className="absolute inset-0 bg-pb-linha" />
            </li>
          </ol>
        </div>

        {/* Quando o negócio cresce */}
        <div className="mt-[clamp(72px,10vw,140px)]">
          <Cabeca>{OFERTA.cresceLabel}</Cabeca>
          <ul className="mb-0 mt-6 list-none p-0">
            {OFERTA.cresce.map((item, i) => (
              <li
                key={item.titulo}
                data-som-passar=""
                onMouseEnter={(e) => passar(e, true)}
                onMouseLeave={(e) => passar(e, false)}
                className="relative overflow-hidden border-b border-pb-linha"
              >
                <span data-cresce-fundo="" aria-hidden="true" className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-pb-superficie" />
                <div
                  data-sobe=""
                  className="relative grid grid-cols-1 gap-3 py-[clamp(22px,2.6vw,36px)] wide:grid-cols-[56px_minmax(0,1fr)_minmax(0,440px)] wide:items-baseline wide:gap-8"
                >
                  <span className="hidden text-sm tabular-nums text-pb-apoio wide:block">{pad(i + 1)}</span>
                  <h3 data-cresce-titulo="" className="m-0 font-display text-[clamp(26px,3.2vw,48px)] font-semibold leading-[1.05] tracking-[-0.035em]">
                    {item.titulo}
                  </h3>
                  <p className="m-0 text-[16px] leading-[1.6] text-pb-apoio">
                    {item.texto}
                    {item.exemplo && <span className="text-pb-texto"> Exemplo: {item.exemplo}.</span>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href="/servicos"
            data-sobe=""
            className="mt-8 flex w-fit items-center gap-2.5 border-b border-pb-texto pb-1 text-base font-bold text-pb-texto transition-colors hover:border-pb-verde hover:text-pb-verde"
          >
            {OFERTA.linkServicos}
            <img src="/assets/arrow-up.png" alt="" className="icone h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Oferta;
