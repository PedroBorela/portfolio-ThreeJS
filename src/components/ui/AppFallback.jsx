import { EMAIL } from '../../constants/portfolio';

// Última rede de segurança: em vez da tela em branco, uma mensagem com o contato e o botão de recarregar
const AppFallback = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-pb-fundo px-gutter text-center text-pb-apoio">
    <p className="m-0 font-display text-2xl font-extrabold text-pb-texto">pedroborela.dev</p>
    <p className="m-0 max-w-[420px] text-base leading-[1.6]">
      Algo deu errado ao carregar a página. Tente recarregar ou fale comigo em{' '}
      <a href={`mailto:${EMAIL}`} className="font-bold text-pb-azul underline underline-offset-4">
        {EMAIL}
      </a>
      .
    </p>
    <button type="button" onClick={() => window.location.reload()} className="btn btn-slime">
      Recarregar
    </button>
  </div>
);

export default AppFallback;
