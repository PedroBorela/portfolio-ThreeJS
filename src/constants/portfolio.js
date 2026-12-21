// Todo o texto do site mora neste arquivo: troque aqui e o site inteiro acompanha.
// Voz: "Negócio bom merece ser achado". Vende o resultado, não o método; sem promessa,
// sem número inventado. Caminhos de imagem são relativos a /public.

export const EMAIL = 'pborela2014@gmail.com';
export const INSTAGRAM = { handle: '@pedroborela.dev', href: 'https://instagram.com/pedroborela.dev' };
export const LINKEDIN = 'https://www.linkedin.com/in/pedro-borela-25b421250/';
export const GITHUB = 'https://github.com/PedroBorela';

// Frases da marca, usadas em mais de um lugar
export const MARCA = {
  bandeira: 'Negócio bom merece ser achado.',
  crenca: 'Aparecer na internet não é luxo de empresa grande: é direito de todo negócio bom.',
  apoio: 'Se o seu negócio é bom, o problema não é você. É que as pessoas não te acham.',
  bordao: 'Eu mostro funcionando.',
  dor: 'Não sei se isso traz cliente ou se é dinheiro jogado fora.',
};

// Links com caminho levam à home; "#contact" fica na página atual, porque as duas têm formulário.
export const NAV = [
  { name: 'Oferta', href: '/#oferta' },
  { name: 'Cases', href: '/#cases' },
  { name: 'Como funciona', href: '/#processo' },
  { name: 'Sobre', href: '/#about' },
  { name: 'Serviços', href: '/servicos' },
];
export const NAV_CTA = 'Quero ser achado';

export const HERO = {
  kicker: 'Site e perfil no Google para negócio local',
  lugar: 'Manhuaçu, MG',
  // A palavra entre [colchetes] ganha o marca-texto verde
  titulo: ['Negócio bom', 'merece ser', '[achado.]'],
  ctaPrincipal: 'Quero ser achado',
  ctaSecundario: 'Ver cases',
};

// Faixa que corre entre o topo e a crença: o que entra na oferta de entrada
export const MARQUEE = ['Site rápido no celular', 'Perfil no Google', 'Botão para o WhatsApp', 'Endereço no mapa', 'Fotos e horário', 'No seu domínio'];

export const CRENCA = {
  label: 'No que eu acredito',
  // A palavra-chave fica em verde legível
  destaque: 'direito',
};

export const DOR = {
  labelDuvida: 'A dúvida',
  legenda: 'É uma pergunta justa. Quem paga por um site tem o direito de saber se ele funciona.',
  labelResposta: 'A resposta',
  texto:
    'Antes de ir pro ar, você vê o seu site pronto e ajusta comigo. Depois que ele está no ar, eu te mostro de onde as pessoas estão chegando: as ligações, os pedidos de rota e as mensagens que vêm pelo Google e pelo site.',
};

export const OFERTA = {
  label: 'Oferta de entrada',
  titulo: ['Comece por onde', 'o cliente procura.'],
  intro: 'Quem precisa de um serviço perto de casa procura no Google e no celular. É ali que o seu negócio tem que estar.',
  servicoId: 'site-google',
  nome: 'Site + perfil no Google',
  publico: 'Para negócio local',
  resumo: 'O seu negócio aparece para quem está procurando, com o caminho certo até você.',
  inclui: [
    'Site rápido, pensado primeiro para o celular',
    'Botão que leva direto para o seu WhatsApp',
    'Perfil da empresa no Google com endereço, horário, fotos e link para o site',
    'Publicado no seu domínio, com HTTPS',
    'Você vê tudo funcionando antes e depois de ir pro ar',
  ],
  cta: 'Quero o meu',
  nota: 'Orçamento sob medida para cada negócio',
  cresceLabel: 'Quando o negócio cresce',
  cresce: [
    { titulo: 'Site ou loja sob medida', texto: 'Visual feito para a sua marca, catálogo e venda online.', exemplo: 'Natureza em Flores' },
    { titulo: 'Vídeos para o Instagram', texto: 'Vídeos que fazem o dedo parar no seu post.' },
    {
      titulo: 'Sistema sob medida',
      texto: 'Para a operação que cresceu além da planilha. Exemplo: o FloriEntregas, sistema de pedidos, produção e entregas para floriculturas.',
    },
  ],
  linkServicos: 'Ver os serviços em detalhe',
};

export const CASES = {
  label: 'Cases',
  titulo: ['Negócios que', 'já estão no ar'],
  intro: 'Sites de negócios reais, de uma floricultura a uma contabilidade. Clique para ver cada um funcionando.',
  verProjeto: 'Ver funcionando',
};

export const FEATURED = [
  {
    n: '01',
    kind: 'Loja online · Floricultura',
    title: 'Natureza em Flores',
    desc: 'Floricultura em Manhuaçu. Loja online com catálogo de buquês e presentes, pagamento com Pix ou cartão e escolha do dia da entrega.',
    href: 'https://naturezaemflores.com.br',
    domain: 'naturezaemflores.com.br',
    img: '/textures/project/natureza-em-flores.webp',
  },
  {
    n: '02',
    kind: 'Site · Saúde e bem-estar',
    title: 'Natureza em Cura',
    desc: 'Espaço de yoga, meditação, psicologia e terapias integrativas. Site com os atendimentos e o agendamento.',
    href: 'https://www.naturezaemcura.com.br',
    domain: 'naturezaemcura.com.br',
    img: '/textures/project/naturezaemcura.webp',
  },
  {
    n: '03',
    kind: 'Institucional e catálogo',
    title: 'A Constrular',
    desc: 'Distribuidora de materiais de construção de Manhuaçu, com seis unidades na região. Site institucional com o catálogo.',
    href: 'https://aconstrular.com.br',
    domain: 'aconstrular.com.br',
    img: '/textures/project/constrular.png',
  },
  {
    n: '04',
    kind: 'Contabilidade',
    title: 'ContMinas',
    desc: 'Contabilidade especializada em quem vende na Amazon e no Mercado Livre. Site rápido, feito para ser encontrado na busca.',
    href: 'https://soucontminas.com.br',
    domain: 'soucontminas.com.br',
    img: '/textures/project/contminas.png',
  },
  {
    n: '05',
    kind: 'Landing page',
    title: 'Trilha Fashion',
    desc: 'Página do programa oficial de aceleração do TikTok Shop para quem vende moda.',
    href: 'https://trilhafashion.com.br',
    domain: 'trilhafashion.com.br',
    img: '/textures/project/trilhafashion.webp',
  },
  {
    n: '06',
    kind: 'Campanha eleitoral',
    title: 'André Português 1080',
    desc: 'Site de campanha com propostas, notícias, agenda, vídeos e recursos de acessibilidade como VLibras.',
    href: 'https://andreportugues.org',
    domain: 'andreportugues.org',
    img: '/textures/project/andreportugues.webp',
  },
];

export const OTHERS_COPY = { titulo: 'Estudos e pesquisa', legenda: 'Projetos acadêmicos e laboratórios' };
export const OTHERS = [
  { n: '07', title: 'LisoControl', kind: 'Finanças para universitários', href: 'https://projetointerdisciplinar-production.up.railway.app/', img: '/textures/project/lisocontrol-site.png' },
  { n: '08', title: 'Memória Sineira MG', kind: 'Acervo digital · UFV', href: 'https://memoria-sineira-mg-production.up.railway.app/', img: '/textures/project/memoria-sineira-site.png' },
  { n: '09', title: 'CoffeaWiki', kind: 'Catálogo de cultivares de café', href: 'https://coffea-wiki.vercel.app', img: '/textures/project/coffeawiki.png' },
  { n: '10', title: 'GSAP Motion Lab', kind: 'Laboratório de animações', href: 'https://curso-gsap.vercel.app/', img: '/textures/project/gsap-lab-site.png' },
];

export const PROCESSO = {
  label: 'Como funciona',
  titulo: ['Do primeiro contato', 'ao seu negócio no ar'],
};
export const PROCESS = [
  {
    n: '01',
    title: 'Conversa',
    desc: 'Você me conta como o seu negócio funciona e quem quer alcançar. Depois eu mando por escrito o que entra, o prazo e o investimento.',
  },
  { n: '02', title: 'Você vê antes', desc: 'Eu mostro como vai ficar antes de qualquer coisa ir pro ar.' },
  { n: '03', title: 'Ajustamos juntos', desc: 'Mexemos no que for preciso até ficar com a cara do seu negócio.' },
  { n: '04', title: 'No ar e no Google', desc: 'Publico o site no seu domínio, organizo o perfil no Google e te mostro funcionando.' },
];

export const SOBRE = {
  label: 'Sobre',
  titulo: 'Prazer, Pedro Borela.',
  texto: [
    'Sou de Manhuaçu, Minas Gerais. Faço sites, vídeos e sistemas para negócios que são bons no que fazem e ainda não aparecem na internet do tamanho que merecem.',
    'Em Manhuaçu, a gente conversa ao vivo. Fora daqui, por chamada.',
  ],
  foto: '/brand/pedro.webp',
  fotoAlt: 'Foto do Pedro Borela sorrindo',
};

// Linha discreta de bastidor (grafite = tecnologia): ferramentas e formação, sem empregador
export const BASTIDOR = {
  label: 'Bastidor',
  ferramentas: 'React, Next.js, Node.js, PostgreSQL, Three.js e GSAP',
  formacao: 'Sistemas de Informação no IF Sudeste MG, com iniciação científica',
};

export const CONTATO = {
  label: 'Contato',
  titulo: ['Vamos fazer o seu', 'negócio ser achado?'],
  intro: 'Conte um pouco sobre o seu negócio. Eu respondo com os próximos passos.',
  linkServicos: 'Ver os serviços e o que está incluso',
  placeholderMensagem: 'O que o seu negócio faz, onde fica e o que você quer resolver.',
  enviado: 'Sua mensagem foi enviada! Respondo em breve.',
  erro: 'Não consegui enviar sua mensagem. Tente de novo ou me chame por e-mail:',
  // Chamada final (a seção 08): o formulário mora na janela, aqui só o convite
  cta: 'Quero ser achado',
  ctaNota: 'Abre um formulário curto: nome, e-mail, o serviço e o que você quer resolver.',
  // Janela de contato (abre de todos os botões de contato do site)
  janela: {
    rotulo: 'Contato',
    titulo: 'Conte sobre o seu negócio',
    intro: 'Não precisa ter tudo definido. Conte o que o negócio faz e o que você quer resolver.',
    passosTitulo: 'O que acontece depois',
    // Tirados do "Como funciona" (PROCESS), sem prometer nada além dele
    passos: [
      { titulo: 'Eu leio e respondo', texto: 'Com os próximos passos, no e-mail que você deixar.' },
      { titulo: 'Proposta por escrito', texto: 'O que entra, o prazo e o investimento.' },
      { titulo: 'Você vê antes', texto: 'Como vai ficar, antes de qualquer coisa ir pro ar.' },
    ],
    alternativa: 'Prefere e-mail ou Instagram?',
    fechar: 'Fechar',
    enviadoTitulo: 'Mensagem enviada',
    enviadoTexto: 'Respondo no e-mail que você deixou, com os próximos passos.',
    instagram: 'Seguir no Instagram',
  },
};

// Página /servicos. `cases` aponta para títulos de FEATURED.
export const SERVICOS_PAGINA = {
  titulo: ['Seu negócio,', 'achado por quem', 'procura.'],
  intro: 'Comece pelo site e pelo perfil no Google. Quando o negócio crescer, eu cresço junto: loja, vídeos e sistema.',
  labelPlanos: 'O que eu faço',
  labelProcesso: 'Como funciona',
  labelCases: 'Exemplos no ar',
  contatoTitulo: ['Vamos começar', 'pelo seu?'],
  contatoIntro: 'Escolha o serviço, conte um pouco sobre o negócio e eu respondo com os próximos passos. Se preferir, chame por e-mail ou no direct.',
};

export const SERVICES = [
  {
    id: 'site-google',
    n: '01',
    name: OFERTA.nome,
    tagline: OFERTA.resumo,
    idealFor: 'Negócio local: comércio, profissional liberal, clínica, restaurante, prestador de serviço.',
    includes: OFERTA.inclui,
    cases: ['Natureza em Cura', 'A Constrular'],
    featured: true,
  },
  {
    id: 'site-sob-medida',
    n: '02',
    name: 'Site ou loja sob medida',
    tagline: 'Um visual feito do zero para a sua marca, com catálogo e venda online quando fizer sentido.',
    idealFor: 'Marcas que vendem pela experiência e negócios que querem vender pela internet.',
    includes: [
      'Visual criado para a sua marca',
      'Catálogo, carrinho e pagamento com Pix ou cartão',
      'Página pensada para levar a pessoa até a compra ou a mensagem',
      'Integrações com WhatsApp, pagamento e análise de visitas',
    ],
    cases: ['Natureza em Flores', 'Trilha Fashion'],
  },
  {
    id: 'video',
    n: '03',
    name: 'Vídeos para o Instagram',
    tagline: 'Vídeos que fazem o dedo parar no seu post e mostram o seu negócio do jeito certo.',
    idealFor: 'Negócios que já estão no Instagram e querem ser lembrados.',
    includes: ['Roteiro pensado para o seu público', 'Vídeo vertical pronto para postar', 'Legenda na tela'],
    cases: [],
  },
  {
    id: 'sistema',
    n: '04',
    name: 'Sistema sob medida',
    tagline: 'Para a operação que cresceu além da planilha.',
    idealFor: 'Negócios que precisam organizar pedidos, estoque, entregas e caixa. Exemplo: o FloriEntregas, feito para floriculturas.',
    includes: [
      'Painel com login e níveis de acesso',
      'Pedidos, estoque e relatórios num lugar só',
      'Avisos automáticos por WhatsApp',
      'Suporte depois da entrega',
    ],
    cases: [],
  },
];

// Opções do campo "Serviço" do formulário
export const SERVICE_OPTIONS = [...SERVICES.map(({ id, name }) => ({ id, name })), { id: 'outro', name: 'Outro projeto' }];
