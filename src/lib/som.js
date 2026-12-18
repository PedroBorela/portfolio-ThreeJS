// Efeitos sonoros do site, tirados da biblioteca do estúdio (videos_claude/sfx_lib), em /public/sons.
// Web Audio: cada som é baixado e decodificado uma vez; tocar() dispara uma cópia com o volume do mapa.
// O navegador só libera áudio depois de um clique ou tecla, então tudo espera esse primeiro gesto.
// Ligado por padrão; a escolha do visitante fica em localStorage 'pb-som'.

const CHAVE = 'pb-som';

// nome de uso → arquivo e volume (discretos: o som acompanha, não chama atenção)
const MAPA = {
  passar: { arq: 'select', vol: 0.16 }, // hover em link, linha e card
  clique: { arq: 'button_3', vol: 0.35 }, // botões e links
  tema: { arq: 'switch', vol: 0.6 },
  abrir: { arq: 'open_ui', vol: 0.3 }, // menu e gaveta abrindo
  fechar: { arq: 'ripple_textures_2', vol: 0.22 },
  escolher: { arq: 'crispy_click', vol: 0.35 }, // opção da gaveta
  pagina: { arq: 'ripple_textures', vol: 0.3 }, // cortina entre páginas
  enviado: { arq: 'confirm', vol: 0.35 },
  erro: { arq: 'negative_glitch_1', vol: 0.3 },
  pop: { arq: 'ui_pop', vol: 0.25 },
  ligar: { arq: 'digital_click', vol: 0.3 }, // o próprio botão de som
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

// Primeiro gesto do visitante: cria o contexto e já baixa todos os sons
const destravar = () => {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  mestre = ctx.createGain();
  mestre.gain.value = 0.9;
  mestre.connect(ctx.destination);
  Object.values(MAPA).forEach(({ arq }) => carregar(arq));
};

if (typeof window !== 'undefined') {
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, destravar, { capture: true, passive: true }));
}

export async function tocar(nome, { forcar = false } = {}) {
  if ((!ativo && !forcar) || !ctx || ctx.state !== 'running') return;
  const item = MAPA[nome];
  if (!item) return;
  // O mesmo som não repete em menos de 70 ms (hover passando rápido por uma lista)
  const agora = performance.now();
  if (ultimos[nome] && agora - ultimos[nome] < 70) return;
  ultimos[nome] = agora;
  const buf = await carregar(item.arq);
  if (!buf) return;
  const fonte = ctx.createBufferSource();
  const ganho = ctx.createGain();
  ganho.gain.value = item.vol;
  fonte.buffer = buf;
  fonte.connect(ganho).connect(mestre);
  fonte.start();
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
