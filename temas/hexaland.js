// O chão é um tabuleiro. Os hexágonos brotam em onda, um puxando o outro, até tomar o mapa.
import { TAU, folha, poligono, prende, risca, sorte, suave } from './traco.js';

const CORES = ['#5fd34a', '#ffc928', '#38c6f4', '#f2a65a', '#3fae3a'];
const hexa = (x, y, r) => Array.from({ length: 6 }, (_, i) => [x + Math.sin((i / 6) * TAU) * r, y + Math.cos((i / 6) * TAU) * r]);
function casas(w, h) {
  const r = Math.max(46, Math.max(w, h) / 15);
  const lista = [];
  for (let l = 0, y = 0; y < h + r * 1.5; l++, y += r * 1.5)
    for (let x = l % 2 ? 0 : -r * 0.87; x < w + r * 1.8; x += r * 1.732) lista.push({ x, y, r, i: lista.length, espera: ((w - x) / w) * 0.62 + sorte(lista.length) * 0.12 });
  return lista;
}
const brota = (t, espera) => {
  const s = prende((t - espera) / 0.24);
  return s * (1 + 0.35 * Math.sin(s * Math.PI));
};
// o tabuleiro parado do fundo: água escura em cima, terra acesa embaixo e à direita
const tabuleiro = casas(1600, 900).map(({ x, y, r, i }) => {
  const terra = y > 610 + sorte(i) * 170 - (x > 1050 ? 120 : 0);
  const cor = terra ? ['#2f8f3f', '#3aa246', '#b9772f', '#2f8f3f', '#247a3a'][Math.floor(sorte(i + 9) * 5)] : ['#22305f', '#263a70', '#1f2a56'][i % 3];
  return `<g><path d="${poligono(hexa(x, y + 9, r * 0.95))}" fill="#10152f"/><path d="${poligono(hexa(x, y, r * 0.95))}" fill="${cor}"/><path d="${poligono(hexa(x, y - 3, r * 0.78))}" fill="#fff" opacity=".05"/></g>`;
});

export default {
  dura: 950,
  som: 'casas',
  fundo: folha(tabuleiro.join('')) + [0, 1, 2].map((v) => folha(tabuleiro.filter((_, i) => i % 19 === v * 6).join(''), 'vivo', v * -2)).join(''),
  recorte: (t, w, h, m) => casas(w, h).map((c) => poligono(hexa(m(c.x), c.y, c.r * 1.03 * Math.min(1, brota(t, c.espera))))).join(''),
  pinta(g, t, w, h) {
    g.lineJoin = 'round';
    for (const c of casas(w, h)) {
      const s = prende((t - c.espera) / 0.24);
      if (s <= 0 || s >= 1) continue;
      const pontos = hexa(c.x, c.y - Math.sin(s * Math.PI) * 26, c.r * brota(t, c.espera));
      g.globalAlpha = 1 - suave(s) * 0.85;
      risca(g, [...pontos, pontos[0]], 7, '#141830');
      g.fillStyle = CORES[c.i % CORES.length];
      g.fill();
    }
    g.globalAlpha = 1;
  },
};
