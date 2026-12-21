import MagneticButton from '../ui/MagneticButton';
import { useContato } from './contexto';

// Todo botão de contato do site abre a mesma janela. É <button> (abre uma janela, não leva a
// outro lugar) com aria-haspopup="dialog". data-som="nenhum": a própria janela toca "abrir".
const BotaoContato = ({ servico, magnetico = true, strength = 0.3, onClick, children, ...props }) => {
  const { abrir } = useContato();
  const aoClicar = (e) => {
    onClick?.(e);
    abrir(servico, e.currentTarget);
  };
  const comum = { type: 'button', 'aria-haspopup': 'dialog', 'data-som': 'nenhum', onClick: aoClicar, ...props };
  if (!magnetico) return <button {...comum}>{children}</button>;
  return (
    <MagneticButton as="button" strength={strength} {...comum}>
      {children}
    </MagneticButton>
  );
};

export default BotaoContato;
