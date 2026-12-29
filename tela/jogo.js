// O jogo aberto: a página dele inteira dentro do hub. É o mesmo endereço, então o que já estava salvo continua valendo.
import { enderecoDe } from '../dados/jogos.js';

const console_ = document.getElementById('console');
const quadro = document.getElementById('quadro');
const TEMPO_DE_SALVAR = 400;
let tela = null;

export const jogando = () => tela !== null;
export const focar = () => tela?.contentWindow?.focus();

export function ligar(jogo) {
  desligar();
  tela = document.createElement('iframe');
  tela.title = jogo.nome;
  tela.allow = 'autoplay; fullscreen; gamepad; clipboard-write; web-share; screen-wake-lock';
  tela.allowFullscreen = true;
  console_.classList.remove('pronto');
  const esta = tela;
  tela.addEventListener('load', () => {
    if (tela !== esta) return;
    console_.classList.add('pronto');
    focar();
  });
  tela.src = enderecoDe(jogo);
  quadro.append(tela);
  console_.hidden = false;
}
export function desligar() {
  if (!tela) return;
  const saindo = tela;
  tela = null;
  console_.hidden = true;
  // trocar a página avisa o jogo que ele está fechando, e é aí que ele salva; só depois o quadro sai
  saindo.contentWindow.location.replace('about:blank');
  setTimeout(() => saindo.remove(), TEMPO_DE_SALVAR);
}
