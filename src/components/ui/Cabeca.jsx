// Abertura de seção: número entre parênteses, nome e uma linha fina que se desenha até a borda.
// Substitui o rótulo verde em caixa alta que se repetia em todas as seções.
const Cabeca = ({ numero, children, className = '' }) => (
  <div className={`flex items-center gap-4 text-[14px] font-medium text-pb-apoio ${className}`}>
    {numero && <span className="font-display font-semibold tabular-nums text-pb-texto">({numero})</span>}
    <span className="whitespace-nowrap">{children}</span>
    <span aria-hidden="true" data-traco="" className="h-px min-w-8 flex-1 bg-pb-linha" />
  </div>
);

export default Cabeca;
