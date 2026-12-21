import { createContext, useContext } from 'react';

// Janela de contato única, aberta de qualquer botão: `abrir(servicoId?, quemAbriu?)`.
// `servicoId` já deixa o serviço marcado; `quemAbriu` recebe o foco de volta ao fechar.
export const ContatoContext = createContext({ abrir: () => {} });
export const useContato = () => useContext(ContatoContext);
