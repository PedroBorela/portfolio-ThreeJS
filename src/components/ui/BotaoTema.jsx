import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useTema } from '../../hooks/useTema';

// Alterna entre o tema claro e o escuro. Sol no escuro (volta para o claro), lua no claro.
// O ícone gira e troca enquanto o círculo do tema novo cobre a tela.
const BotaoTema = ({ className = '' }) => {
  const { tema, alternar } = useTema();
  const iconeRef = useRef(null);
  const escuro = tema === 'escuro';

  const clicar = (e) => {
    const botao = e.currentTarget;
    alternar(botao);
    if (iconeRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(iconeRef.current, { rotate: -90, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1,0.5)' });
    }
  };

  return (
    <button
      type="button"
      data-som="tema"
      onClick={clicar}
      aria-pressed={escuro}
      aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-pb-linha text-pb-texto transition-colors hover:border-pb-texto ${className}`}
    >
      <svg ref={iconeRef} viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {escuro ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </>
        ) : (
          <path d="M20.2 14.6A8.2 8.2 0 0 1 9.4 3.8a8.2 8.2 0 1 0 10.8 10.8Z" />
        )}
      </svg>
    </button>
  );
};

export default BotaoTema;
