import { useTema } from '../../hooks/useTema';

// Alterna entre o tema claro e o escuro. Sol no escuro (volta para o claro), lua no claro.
const BotaoTema = ({ className = '' }) => {
  const { tema, alternar } = useTema();
  const escuro = tema === 'escuro';

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={escuro}
      aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className={`flex h-11 w-11 items-center justify-center rounded-md border border-pb-linha bg-pb-superficie text-pb-texto transition-colors hover:border-pb-texto ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
