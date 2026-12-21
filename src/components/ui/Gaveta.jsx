import { useEffect, useId, useRef, useState } from 'react';
import { gsap, matches, REDUCE } from '../../lib/gsap';
import { tocar } from '../../lib/som';

// Gaveta de seleção do formulário, no lugar do <select> nativo (que o navegador desenha do jeito dele).
// Botão com a linha de baixo, igual aos outros campos; a lista abre numa cortina, as opções sobem uma a uma.
// Teclado: setas, Home/End, Enter/Espaço escolhem, Esc fecha. O valor vai num <input> escondido com
// `required`, para o formulário continuar validando e o FormData continuar lendo `name`.
const Gaveta = ({ label, name, options, value, onChange, required = false, placeholder = 'Selecione uma opção' }) => {
  const id = useId();
  const rootRef = useRef(null);
  const botaoRef = useRef(null);
  const listaRef = useRef(null);
  const setaRef = useRef(null);
  const [aberta, setAberta] = useState(false);
  const [ativa, setAtiva] = useState(-1);
  const escolhida = options.find((o) => o.id === value);

  // Abre e fecha com cortina; a seta gira
  useEffect(() => {
    const lista = listaRef.current;
    const reduzir = matches(REDUCE);
    if (aberta) {
      gsap.set(lista, { visibility: 'visible' });
      if (reduzir) gsap.set(lista, { clipPath: 'inset(0% 0% 0% 0%)' });
      else {
        gsap.fromTo(lista, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'expo.out', overwrite: true });
        gsap.fromTo(lista.querySelectorAll('li'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out', stagger: 0.035, delay: 0.05 });
      }
    } else {
      gsap.to(lista, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: reduzir ? 0 : 0.35,
        ease: 'expo.in',
        overwrite: true,
        onComplete: () => gsap.set(lista, { visibility: 'hidden' }),
      });
    }
    if (!reduzir) gsap.to(setaRef.current, { rotate: aberta ? 180 : 0, duration: 0.5, ease: 'expo.out' });
  }, [aberta]);

  // Clique fora fecha
  useEffect(() => {
    if (!aberta) return undefined;
    const fora = (e) => {
      if (!rootRef.current?.contains(e.target)) setAberta(false);
    };
    document.addEventListener('pointerdown', fora);
    return () => document.removeEventListener('pointerdown', fora);
  }, [aberta]);

  const abrir = () => {
    tocar('abrir');
    setAtiva(Math.max(0, options.findIndex((o) => o.id === value)));
    setAberta(true);
  };

  const escolher = (i) => {
    tocar('escolher');
    onChange(options[i].id);
    setAberta(false);
    botaoRef.current?.focus();
  };

  const tecla = (e) => {
    if (!aberta) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        abrir();
      }
      return;
    }
    const ultimo = options.length - 1;
    if (e.key === 'ArrowDown') setAtiva((i) => Math.min(ultimo, i + 1));
    else if (e.key === 'ArrowUp') setAtiva((i) => Math.max(0, i - 1));
    else if (e.key === 'Home') setAtiva(0);
    else if (e.key === 'End') setAtiva(ultimo);
    else if (e.key === 'Enter' || e.key === ' ') {
      if (ativa >= 0) escolher(ativa);
    } else if (e.key === 'Escape') {
      // Esc fecha só a gaveta: não deixa chegar na janela de contato, que fecharia junto
      e.stopPropagation();
      setAberta(false);
    } else if (e.key === 'Tab') {
      setAberta(false);
      return;
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="group relative flex min-w-0 flex-col gap-1">
      <span id={`${id}-rotulo`} className="text-[14px] font-bold text-pb-texto">
        {label}
      </span>
      <div className="relative">
        <button
          ref={botaoRef}
          type="button"
          role="combobox"
          data-som="nenhum"
          aria-haspopup="listbox"
          aria-expanded={aberta}
          aria-controls={`${id}-lista`}
          aria-labelledby={`${id}-rotulo ${id}-valor`}
          aria-activedescendant={aberta && ativa >= 0 ? `${id}-op-${ativa}` : undefined}
          onClick={() => (aberta ? setAberta(false) : abrir())}
          onKeyDown={tecla}
          className="flex min-h-12 w-full items-center justify-between gap-4 border-0 border-b border-pb-linha bg-transparent px-0 pb-3 pt-2 text-left text-[clamp(18px,1.6vw,22px)] outline-none"
        >
          <span id={`${id}-valor`} className={escolhida ? 'text-pb-texto' : 'text-pb-apoio/50'}>
            {escolhida ? escolhida.name : placeholder}
          </span>
          <svg ref={setaRef} viewBox="0 0 12 12" className="h-3 w-3 flex-none text-pb-texto" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-pb-azul transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-focus-within:scale-x-100 ${aberta ? 'scale-x-100' : 'scale-x-0'}`}
        />
        {/* Valor para o formulário: valida `required` e entra no FormData */}
        <input
          tabIndex={-1}
          aria-hidden="true"
          name={name}
          value={value}
          required={required}
          onChange={() => {}}
          onFocus={() => botaoRef.current?.focus()}
          className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
        />

        <ul
          ref={listaRef}
          id={`${id}-lista`}
          role="listbox"
          aria-labelledby={`${id}-rotulo`}
          className="invisible absolute inset-x-0 top-[calc(100%+8px)] z-20 m-0 list-none overflow-hidden rounded-[6px] bg-pb-contraste p-2 text-pb-sobre shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)] [clip-path:inset(0%_0%_100%_0%)]"
        >
          {options.map((o, i) => {
            const marcada = o.id === value;
            return (
              <li
                key={o.id}
                id={`${id}-op-${i}`}
                role="option"
                aria-selected={marcada}
                data-som="nenhum"
                data-som-passar=""
                onPointerEnter={() => setAtiva(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => escolher(i)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-[4px] px-4 py-3 text-[17px] transition-colors ${
                  i === ativa ? 'bg-pb-sobre/10' : ''
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-5 font-display text-[12px] font-semibold tabular-nums text-pb-inv">{String(i + 1).padStart(2, '0')}</span>
                  {o.name}
                </span>
                {marcada && (
                  <svg viewBox="0 0 12 12" className="h-3 w-3 flex-none text-pb-inv" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m2.5 6.5 2.3 2.3L9.5 3.5" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Gaveta;
