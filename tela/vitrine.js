// A fila de quadros: o escolhido na frente e os outros recuando para o fundo. O CSS posiciona pelo `--d`, a distância até ele.
import { JOGOS } from '../dados/jogos.js';
import { temaDe } from '../temas/indice.js';
import { tocar } from './som.js';

export function criarVitrine({ area, fila, aoEscolher, aoAbrir }) {
  let atual = -1;
  const quadros = JOGOS.map((jogo, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'quadro';
    b.dataset.tema = temaDe(jogo).id;
    b.style.setProperty('--capa', `url("${new URL(`../capas/${jogo.id}.jpg`, import.meta.url)}")`);
    b.innerHTML = '<span></span>';
    b.firstChild.textContent = jogo.nome;
    b.onclick = () => (i === atual ? aoAbrir(jogo) : ir(i));
    return b;
  });
  fila.append(...quadros);

  function ir(i, { mudo = false } = {}) {
    const novo = Math.max(0, Math.min(JOGOS.length - 1, i));
    if (novo === atual) return mudo || tocar('fim');
    if (!mudo) tocar(temaDe(JOGOS[novo]).som ?? 'passa');
    const troca = { sentido: Math.sign(novo - atual), direto: mudo };
    atual = novo;
    quadros.forEach((q, k) => {
      const d = k - atual;
      q.style.setProperty('--d', d);
      q.style.zIndex = d < 0 ? 0 : JOGOS.length - d;
      q.classList.toggle('passou', d < 0);
      q.classList.toggle('escolhido', d === 0);
      q.tabIndex = d === 0 ? 0 : -1;
      q.setAttribute('aria-current', d === 0);
    });
    aoEscolher(JOGOS[atual], troca);
  }

  // arrastar com o dedo ou o mouse: cada passo de arrasto anda um quadro
  let inicio = null;
  let arrastou = false;
  area.addEventListener('pointerdown', (e) => ([inicio, arrastou] = [e.clientX, false]));
  addEventListener('pointermove', (e) => {
    if (inicio === null) return;
    const passo = Math.max(60, area.clientWidth * 0.14);
    const andou = Math.trunc((inicio - e.clientX) / passo);
    if (!andou) return;
    arrastou = true;
    inicio -= andou * passo;
    ir(atual + andou);
  });
  for (const fim of ['pointerup', 'pointercancel']) addEventListener(fim, () => (inicio = null));
  area.addEventListener('click', (e) => arrastou && (e.stopPropagation(), e.preventDefault()), true);

  let folga = 0;
  area.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (Date.now() < folga) return;
    folga = Date.now() + 220;
    ir(atual + Math.sign(e.deltaY || e.deltaX));
  }, { passive: false });

  return { ir, andar: (n) => ir(atual + n), jogo: () => JOGOS[atual] };
}
