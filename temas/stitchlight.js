// Tudo de pano. Uma agulha atravessa a tela puxando a linha e costura o pano novo por cima do velho.
import { risca, suave, poligono, traca } from './traco.js';

const TINTA = '#150f1d';
const LINHA = '#e0345a';
const frente = (t, w) => w + 60 - suave(t) * (w + 200);
const emenda = (y, x) => x + 15 * Math.sin(y / 74) + 6 * Math.sin(y / 23);

const retalho = (pontos, cor, trama) => `<path d="${poligono(pontos)}" fill="${cor}"/><path d="${poligono(pontos)}" fill="url(#${trama})"/><path d="${poligono(pontos)}" class="ponto"/>`;

export default {
  dura: 1050,
  som: 'costura',
  fundo: `<svg class="folha" viewBox="0 0 1600 900">
    <defs>
      <pattern id="xadrez" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 0h32v64H0zM0 0h64v32H0z" fill="#fff" opacity=".07"/></pattern>
      <pattern id="bolinha" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="6" fill="#ffe9c4" opacity=".16"/><circle cx="35" cy="35" r="6" fill="#ffe9c4" opacity=".16"/></pattern>
      <pattern id="risca" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0h12v30H0z" fill="#000" opacity=".16"/></pattern>
    </defs>
    ${retalho([[-40, 620], [420, 560], [500, 940], [-40, 940]], '#5b2440', 'xadrez')}
    ${retalho([[420, 560], [980, 640], [940, 940], [500, 940]], '#3d2a5c', 'bolinha')}
    ${retalho([[980, 640], [1640, 520], [1640, 940], [940, 940]], '#7a2b3c', 'risca')}
    ${retalho([[1180, -40], [1640, -40], [1640, 520], [1250, 590]], '#33234c', 'xadrez')}
    <path class="cicatriz" d="M-20 470C260 390 420 520 700 440S1080 350 1240 420"/>
  </svg>`,
  recorte(t, w, h, m) {
    const x = frente(t, w);
    const borda = [];
    for (let y = -20; y <= h + 20; y += 16) borda.push([m(emenda(y, x)), y]);
    return poligono([...borda, [m(w + 400), h + 20], [m(w + 400), -20]]);
  },
  pinta(g, t, w, h) {
    const x = frente(t, w);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const borda = [];
    for (let y = -20; y <= h + 20; y += 16) borda.push([emenda(y, x), y]);
    risca(g, borda, 7, TINTA);
    for (let y = 8; y < h; y += 36) {
      const c = emenda(y, x);
      const ponto = [[c - 17, y - 5], [c + 17, y + 6]];
      risca(g, ponto, 11, TINTA);
      risca(g, ponto, 6, LINHA);
    }
    // a linha da agulha: pontos corridos no pano novo, que somem no fim
    const alt = (px) => h * 0.5 + Math.sin(px / 95) * h * 0.11;
    const some = Math.min(1, (1 - t) * 4);
    const rastro = [];
    for (let px = x; px <= w + 40; px += 12) rastro.push([px, alt(px)]);
    g.globalAlpha = some;
    g.setLineDash([24, 20]);
    risca(g, rastro, 11, TINTA);
    risca(g, rastro, 6, LINHA);
    g.setLineDash([]);
    g.globalAlpha = 1;
    const tam = Math.min(210, Math.max(120, w * 0.2));
    g.save();
    g.translate(x - tam * 0.62, alt(x - tam * 0.62));
    g.rotate(Math.atan((Math.cos((x - tam) / 95) * h * 0.11) / 95));
    risca(g, [[tam * 0.42, 0], [tam * 0.62, 0]], 6, LINHA);
    traca(g, [[-tam / 2, 0], [-tam * 0.3, -5], [tam * 0.4, -9], [tam / 2, 0], [tam * 0.4, 9], [-tam * 0.3, 5]]);
    g.closePath();
    g.fillStyle = '#dfe6ee';
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = TINTA;
    g.stroke();
    risca(g, [[tam * 0.32, 0], [tam * 0.42, 0]], 5, TINTA);
    g.restore();
  },
};
