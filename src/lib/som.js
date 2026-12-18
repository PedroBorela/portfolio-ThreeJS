// Efeitos sonoros do site, tirados da biblioteca do estúdio (videos_claude/sfx_lib), em /public/sons.
// Web Audio: cada som é baixado e decodificado uma vez; tocar() dispara uma cópia com o volume do mapa.
// O navegador só libera áudio depois de um clique ou tecla, então tudo espera esse primeiro gesto.
// Ligado por padrão; a escolha do visitante fica em localStorage 'pb-som'.

const CHAVE = 'pb-som';

// nome de uso → arquivo e volume (discretos: o som acompanha, não chama atenção)
const MAPA = {
  passar: { arq: ['select', 'button_1', 'button_2'], vol: 0.16 }, // hover: alterna entre três toques
  clique: { arq: 'button_3', vol: 0.35 }, // botões e links
  tema: { arq: 'switch', vol: 0.6 },
  abrir: { arq: 'open_ui', vol: 0.3 }, // menu e gaveta abrindo
  fechar: { arq: 'ripple_textures_2', vol: 0.22 },
  escolher: { arq: 'crispy_click', vol: 0.35 }, // opção da gaveta
  pagina: { arq: 'ripple_textures', vol: 0.3 }, // cortina entre páginas
  enviado: { arq: 'confirm', vol: 0.35 },
  erro: { arq: 'negative_glitch_1', vol: 0.3 },
  pop: { arq: 'ui_pop', vol: 0.25 },
  card: { arq: 'ui_pop', vol: 0.22 }, // cada card entrando na tela
  ligar: { arq: 'digital_click', vol: 0.3 }, // o próprio botão de som
  passo: { arq: 'chime', vol: 0.28 }, // cada passo do processo acendendo
  letra: { arq: 'chime', vol: 0.2, pausa: 35, dura: 0.9 }, // cada letra do nome no rodapé é uma nota
};

let ctx = null;
let mestre = null;
const buffers = {};
const ultimos = {};
const ouvintes = new Set();
let ativo = (() => {
  try {
    return localStorage.getItem(CHAVE) !== '0';
  } catch {
    return true;
  }
})();

const carregar = async (arq) => {
  if (buffers[arq] || !ctx) return buffers[arq];
  buffers[arq] = fetch(`/sons/${arq}.mp3`)
    .then((r) => r.arrayBuffer())
    .then((b) => ctx.decodeAudioData(b))
    .catch(() => null);
  return buffers[arq];
};

// Primeiro gesto do visitante: cria o contexto e já baixa todos os sons.
// No celular (iOS principalmente) só toque que termina libera áudio: touchend, pointerup ou click.
// touchstart/pointerdown de dedo não contam, então o contexto nascia mudo e ficava assim.
const silencio = () => {
  // Tocar algo dentro do próprio gesto é o que o Safari/WebKit exige para soltar o áudio
  const vazio = ctx.createBufferSource();
  vazio.buffer = ctx.createBuffer(1, 1, 22050);
  vazio.connect(ctx.destination);
  vazio.start(0);
};

const destravar = (e) => {
  // Dedo encostando (pointerdown de toque) não é gesto válido no iOS: espera o toque terminar
  if (e?.type === 'pointerdown' && e.pointerType !== 'mouse') return;
  if (ctx) {
    if (ctx.state !== 'running') {
      silencio();
      ctx.resume().catch(() => {});
    }
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  mestre = ctx.createGain();
  mestre.gain.value = 0.9;
  mestre.connect(ctx.destination);
  silencio();
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  Object.values(MAPA).forEach(({ arq }) => [arq].flat().forEach(carregar));
};

if (typeof window !== 'undefined') {
  ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click'].forEach((ev) =>
    window.addEventListener(ev, destravar, { capture: true, passive: true }),
  );
  // Volta do app em segundo plano: o iOS deixa o contexto "interrupted"
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  });
}

// Hover: cada passada usa o próximo toque da lista, numa altura um pouco diferente,
// para a mesma lista de links não soar sempre igual
const ALTURAS = [1, 1.12, 0.94, 1.19, 1.06];
let giro = 0;

export async function tocar(nome, { forcar = false, taxa } = {}) {
  if ((!ativo && !forcar) || !ctx) return;
  // Primeiro toque no celular: o contexto acabou de ser criado e ainda está retomando
  if (ctx.state !== 'running') await ctx.resume().catch(() => {});
  if (ctx.state !== 'running') return;
  const item = MAPA[nome];
  if (!item) return;
  // O mesmo som não repete em menos de 70 ms (hover passando rápido por uma lista);
  // as letras do rodapé aceitam menos, para a passada soar como escala
  const agora = performance.now();
  if (ultimos[nome] && agora - ultimos[nome] < (item.pausa ?? 70)) return;
  ultimos[nome] = agora;
  let arq = item.arq;
  let rate = taxa || 1;
  if (Array.isArray(arq)) {
    arq = arq[giro % arq.length];
    if (!taxa) rate = ALTURAS[giro % ALTURAS.length];
    giro += 1;
  }
  const buf = await carregar(arq);
  if (!buf) return;
  const fonte = ctx.createBufferSource();
  const ganho = ctx.createGain();
  ganho.gain.value = item.vol;
  fonte.buffer = buf;
  fonte.playbackRate.value = rate;
  fonte.connect(ganho).connect(mestre);
  fonte.start();
  // Nota grave toca mais devagar e ficaria longa demais: some até "dura" segundos
  if (item.dura) {
    const t = ctx.currentTime;
    ganho.gain.setValueAtTime(item.vol, t);
    ganho.gain.exponentialRampToValueAtTime(0.001, t + item.dura);
    fonte.stop(t + item.dura);
  }
}

export const somAtivo = () => ativo;

export function alternarSom() {
  ativo = !ativo;
  try {
    localStorage.setItem(CHAVE, ativo ? '1' : '0');
  } catch {
    // sem localStorage: vale só nesta visita
  }
  destravar();
  if (ativo) tocar('ligar');
  ouvintes.forEach((f) => f(ativo));
  return ativo;
}

export function ouvirSom(f) {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
}
