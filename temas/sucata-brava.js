// Ferro-velho. Duas chapas batem no meio da tela, soltam faísca e o painel treme.
import { acelera, folha, poligono, prende, risca, sorte } from './traco.js';

const BATE = 0.46;
const GIRO = -0.32;
const U = [Math.cos(GIRO), Math.sin(GIRO)];
const N = [-U[1], U[0]];
const ponto = (w, h, u, n) => [w / 2 + U[0] * u + N[0] * n, h / 2 + U[1] * u + N[1] * n];
const vao = (t, L) => (1 - acelera(prende(t / BATE))) * L * 0.62;
const chapa = (w, h, L, k, lado) => [ponto(w, h, -L, k * lado), ponto(w, h, L, k * lado), ponto(w, h, L, (k + L) * lado), ponto(w, h, -L, (k + L) * lado)];
const rebites = (lista) => lista.map(([x, y]) => `<circle cx="${x}" cy="${y + 2}" r="11" fill="#0d0a10"/><circle cx="${x}" cy="${y}" r="10" fill="#7b6a63"/><circle cx="${x - 3}" cy="${y - 3}" r="4" fill="#c9b4a4"/>`).join('');

export default {
  dura: 1000,
  impacto: BATE,
  som: 'chapa',
  fundo: `<svg class="folha" viewBox="0 0 1600 900">
    <defs>
      <pattern id="zebra" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0h60v60H0z" fill="#17121a"/><path d="M0 0h30v60H0z" fill="#e5a91b"/></pattern>
      <pattern id="piso" width="56" height="56" patternUnits="userSpaceOnUse"><path d="m10 18 14-10M38 46 52 36M36 10l14 10M8 38l14 10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".05"/></pattern>
    </defs>
    <path d="M-20-20h1640v560L1040 640 0 560z" fill="#5b2d22"/><path d="M700-20h920v500L1060 590 760 420z" fill="#7c3b22"/>
    <path d="M-20-20h730l60 440-790 90z" fill="#4a2520"/><path d="M-20 560 1060 640 1620 520v400H-20z" fill="#2a2126"/><path d="M-20 560 1060 640 1620 520v400H-20z" fill="url(#piso)"/>
    <path d="M-20 560 1060 640 1620 520v34L1060 676-20 594z" fill="url(#zebra)"/>
    ${rebites([[40, 40], [660, 40], [720, 380], [780, 40], [1560, 40], [1560, 440], [1060, 550], [40, 470]])}
  </svg>${[0, 1, 2].map((v) => folha(Array.from({ length: 5 }, (_, i) => `<circle cx="${Math.round(640 + sorte(i + v * 7) * 900)}" cy="${Math.round(140 + sorte(i + v * 5 + 30) * 240)}" r="${3 + (i % 3)}" fill="#ffb13d"/>`).join(''), 'faiscas', v * -0.8)).join('')}`,
  recorte(t, w, h, m) {
    const L = Math.hypot(w, h);
    const k = vao(t, L);
    return [1, -1].map((lado) => poligono(chapa(w, h, L, k, lado).map(([x, y]) => [m(x), y]))).join('');
  },
  pinta(g, t, w, h) {
    const L = Math.hypot(w, h);
    const k = vao(t, L);
    const depois = prende((t - BATE) / (1 - BATE));
    g.globalAlpha = 1 - depois;
    for (const lado of [1, -1]) {
      const faixa = (a, b) => [ponto(w, h, -L, a * lado), ponto(w, h, L, a * lado), ponto(w, h, L, b * lado), ponto(w, h, -L, b * lado)];
      const pinta = (pontos, cor) => {
        g.beginPath();
        for (const [x, y] of pontos) g.lineTo(x, y);
        g.fillStyle = cor;
        g.fill();
      };
      pinta(faixa(k, k + 44), '#17121a');
      for (let u = -L / 2; u < L / 2; u += 64) pinta([ponto(w, h, u, (k + 5) * lado), ponto(w, h, u + 32, (k + 5) * lado), ponto(w, h, u + 52, (k + 39) * lado), ponto(w, h, u + 20, (k + 39) * lado)], '#ffc41f');
    }
    if (t > BATE) {
      g.lineCap = 'round';
      risca(g, [ponto(w, h, -L, 0), ponto(w, h, L, 0)], 26 * (1 - depois), '#fff3cf');
      for (let i = 0; i < 70; i++) {
        const u = (sorte(i) - 0.5) * L * 0.9;
        const forca = 120 + sorte(i + 100) * 420;
        const ang = sorte(i + 200) * Math.PI * 2;
        const onde = (d) => {
          const [x, y] = ponto(w, h, u, 0);
          return [x + Math.cos(ang) * forca * d, y + Math.sin(ang) * forca * d + 260 * d * d];
        };
        risca(g, [onde(depois), onde(Math.max(0, depois - 0.07))], 5 * (1 - depois) + 1, i % 3 ? '#ffb13d' : '#fff3cf');
      }
    }
    g.globalAlpha = 1;
  },
};
