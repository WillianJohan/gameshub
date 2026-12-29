// Troca o tema do painel: põe o fundo novo sobre o velho, recorta-o no formato do efeito e pinta o efeito por cima de tudo.
import { temaDe } from '../temas/indice.js';

const DENSIDADE = Math.min(1.5, window.devicePixelRatio || 1); // além disso o celular gasta e o olho não vê
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

export function criarTransicao({ painel, fundos, efeito }) {
  const g = efeito.getContext('2d');
  let corrida = 0;

  function assentar(novo) {
    novo.style.clipPath = '';
    for (const f of [...fundos.children]) if (f !== novo) f.remove();
    efeito.hidden = true;
    fundos.classList.remove('trocando');
  }

  return function trocar(jogo, { sentido = 1, direto = false } = {}) {
    const tema = temaDe(jogo);
    const esta = ++corrida; // quem passa depressa larga a troca anterior no meio, e o fundo dela fica por baixo
    const novo = document.createElement('div');
    novo.className = 'fundo';
    novo.dataset.tema = tema.id;
    novo.style.setProperty('--cor', jogo.cor);
    novo.innerHTML = tema.fundo;
    if (fundos.lastElementChild) assentar(fundos.lastElementChild);
    fundos.append(novo);
    painel.dataset.tema = tema.id;
    if (direto || quieto.matches) return assentar(novo);

    const [w, h] = [painel.clientWidth, painel.clientHeight];
    const espelhado = sentido < 0;
    const m = espelhado ? (x) => w - x : (x) => x;
    efeito.width = w * DENSIDADE;
    efeito.height = h * DENSIDADE;
    efeito.hidden = false;
    fundos.classList.add('trocando');
    let comeco = null;
    let bateu = false;
    function quadro(agora) {
      if (esta !== corrida) return;
      comeco ??= agora;
      const t = (agora - comeco) / tema.dura;
      if (t >= 1) return assentar(novo);
      novo.style.clipPath = `path("${tema.recorte(t, w, h, m) || 'M0 0Z'}")`;
      g.setTransform(DENSIDADE, 0, 0, DENSIDADE, 0, 0);
      g.clearRect(0, 0, w, h);
      if (espelhado) g.transform(-1, 0, 0, 1, w, 0);
      g.save();
      tema.pinta(g, t, w, h, { espelhado });
      g.restore();
      if (!bateu && t >= tema.impacto) {
        bateu = true;
        painel.animate([[0, 0], [-9, 7], [8, -6], [-5, -4], [3, 3], [0, 0]].map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), 260);
      }
      requestAnimationFrame(quadro);
    }
    novo.style.clipPath = 'path("M0 0Z")';
    requestAnimationFrame(quadro);
  };
}
