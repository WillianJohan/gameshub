// Liga as peças: vitrine, avatar, jogo aberto, menu do hub e o endereço (#jogo abre direto e o voltar do navegador fecha).
import { JOGOS, jogoDe } from '../dados/jogos.js';
import { desenhar } from './avatar/desenho.js';
import { carregar } from './avatar/sorteio.js';
import { criarEditor } from './editor.js';
import { ouvir } from './entrada.js';
import { guardar, ler } from './guardado.js';
import { desligar, focar, jogando, ligar } from './jogo.js';
import { somLigado, tocar, trocarSom } from './som.js';
import { criarTransicao } from './transicao.js';
import { criarVitrine } from './vitrine.js';

const $ = (id) => document.getElementById(id);
const painel = $('painel');
const guia = $('guia');
const perfil = carregar();

function mostrarPerfil() {
  $('perfil-nome').textContent = perfil.nome;
  $('avatar').innerHTML = desenhar(perfil.pecas);
  $('rosto').innerHTML = desenhar(perfil.pecas);
}
const editar = criarEditor(perfil, mostrarPerfil);

const trocarTema = criarTransicao({ painel, fundos: $('fundos'), efeito: $('efeito') });
const vitrine = criarVitrine({
  area: $('vitrine'),
  fila: $('fila'),
  aoAbrir: abrir,
  aoEscolher(jogo, troca) {
    $('ficha-nome').textContent = jogo.nome;
    $('ficha-frase').textContent = jogo.frase;
    $('ficha-gente').textContent = jogo.gente;
    trocarTema(jogo, troca);
    guardar('ultimo', jogo.id);
  },
});

function abrir(jogo) {
  history.pushState(null, '', `#${jogo.id}`);
  seguirEndereco();
}
function sair() {
  history.pushState(null, '', location.pathname + location.search);
  seguirEndereco();
}
function seguirEndereco() {
  const jogo = jogoDe(location.hash.slice(1));
  guia.close();
  painel.inert = Boolean(jogo);
  document.title = jogo ? `${jogo.nome} · Games Hub` : 'Games Hub';
  if (jogo) {
    $('editor').close();
    vitrine.ir(JOGOS.indexOf(jogo), { mudo: true });
    ligar(jogo);
    tocar('abre');
  } else if (jogando()) {
    desligar();
    tocar('volta');
    $('jogar').focus({ preventScroll: true });
  }
}

function alternarGuia() {
  if (!jogando()) return;
  if (guia.open) return guia.close();
  const cheia = guia.querySelector('[data-faz=cheia]');
  cheia.hidden = !document.fullscreenEnabled;
  cheia.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
  guia.showModal();
  tocar('passa');
}
const NO_GUIA = {
  continuar: () => guia.close(),
  sair,
  cheia() {
    (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
    guia.close();
  },
};
guia.addEventListener('click', (e) => (e.target === guia ? guia.close() : NO_GUIA[e.target.dataset.faz]?.()));
guia.addEventListener('close', focar);

function mostrarSom() {
  $('som').setAttribute('aria-label', somLigado() ? 'Desligar os sons do painel' : 'Ligar os sons do painel');
  $('som').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9z" fill="currentColor"/><path d="${somLigado() ? 'M15.5 8.5q3 3.5 0 7M18.5 6q5 6 0 12' : 'm16 9 6 6m0-6-6 6'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
}
$('som').onclick = () => (trocarSom(), mostrarSom());
$('jogar').onclick = () => abrir(vitrine.jogo());
$('perfil').onclick = editar;
$('avatar').onclick = editar;
$('abrir-guia').onclick = alternarGuia;

// numa janela aberta, as setas andam pelos botões dela
function andarNaJanela(janela, n) {
  const botoes = [...janela.querySelectorAll('button:not([disabled]):not([hidden])')];
  const i = botoes.indexOf(document.activeElement);
  botoes[(i + n + botoes.length) % botoes.length].focus();
  tocar('passa');
}
ouvir((acao, daTecla) => {
  if (acao === 'guia') return alternarGuia(), true;
  const janela = document.querySelector('dialog[open]');
  if (janela) {
    if (acao === 'cima' || acao === 'baixo') return andarNaJanela(janela, acao === 'cima' ? -1 : 1), true;
    if (acao === 'volta' && !daTecla) return janela.close(), true;
    if (acao === 'confirma' && !daTecla) return document.activeElement.click(), true;
    return false; // Enter e Esc a própria janela já resolve
  }
  if (jogando()) return false;
  if (acao === 'esquerda' || acao === 'direita') return vitrine.andar(acao === 'esquerda' ? -1 : 1), true;
  if (acao === 'perfil') return editar(), true;
  if (acao === 'confirma') {
    if (daTecla && document.activeElement.matches('button')) return false; // o Enter já aperta o botão focado
    return abrir(vitrine.jogo()), true;
  }
  return false;
});

addEventListener('popstate', seguirEndereco);
mostrarPerfil();
mostrarSom();
vitrine.ir(Math.max(0, JOGOS.findIndex((j) => j.id === ler('ultimo'))), { mudo: true });
seguirEndereco();
