// Cassino. As bolas B-I-N-G-O caem, quicam e estouram até cobrir a tela, com confete.
import { TAU, acelera, circulo, folha, prende, sorte } from './traco.js';

const LETRAS = [['B', '#e23b4a'], ['I', '#f39a1f'], ['N', '#27a35f'], ['G', '#2a86d8'], ['O', '#8a4fc4']];
const CAI = 0.5;
const quica = (s) => (s < 0.6 ? (s / 0.6) ** 2 : 1 - 0.22 * Math.sin(((s - 0.6) / 0.4) * Math.PI));
function bolas(t, w, h) {
  const raio = Math.min(w / 11, h / 7);
  return LETRAS.map(([letra, cor], i) => {
    const cai = prende((t - i * 0.035) / (CAI - 0.14));
    const cresce = acelera(prende((t - CAI) / (1 - CAI)));
    return { letra, cor, x: w * (0.1 + i * 0.2), y: -raio * 1.5 + quica(cai) * (h * (0.5 + (i % 2) * 0.1) + raio * 1.5), r: raio + cresce * Math.hypot(w, h) * 0.95, cresce, giro: (1 - cai) * -2.4 };
  });
}

export default {
  dura: 1100,
  som: 'bingo',
  fundo: `<div class="raios"></div>${LETRAS.map(([l, c], i) => {
    const [x, y, r] = [[715, 640, 44], [760, 800, 62], [1010, 560, 38], [1500, 180, 54], [900, 860, 40]][i];
    return folha(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="#fff8ea"/><text x="${x}" y="${y + r * 0.27}" font-size="${r * 0.8}" text-anchor="middle" fill="#3a0a20">${l}</text>`, 'bola', -i * 1.3);
  }).join('')}`,
  recorte: (t, w, h) => bolas(t, w, h).map((b) => circulo(b.x, b.y, b.r)).join(''),
  pinta(g, t, w, h, { espelhado }) {
    for (const b of bolas(t, w, h)) {
      if (b.cresce >= 1) continue;
      g.save();
      g.globalAlpha = prende(1 - b.cresce * 5);
      g.translate(b.x, b.y);
      g.rotate(b.giro);
      if (espelhado) g.scale(-1, 1);
      for (const [r, cor] of [[b.r, b.cor], [b.r * 0.62, '#fff8ea']]) {
        g.beginPath();
        g.arc(0, 0, r, 0, TAU);
        g.fillStyle = cor;
        g.fill();
      }
      g.fillStyle = '#3a0a20';
      g.font = `${b.r * 0.86}px Lilita, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(b.letra, 0, b.r * 0.04);
      g.restore();
    }
    const s = prende((t - CAI) / (1 - CAI));
    if (!s) return;
    g.globalAlpha = prende((1 - s) * 2.5);
    for (let i = 0; i < 90; i++) {
      const ang = sorte(i) * TAU;
      const longe = (0.15 + sorte(i + 100) * 0.6) * Math.max(w, h) * (1 - (1 - s) ** 3);
      g.save();
      g.translate(w / 2 + Math.cos(ang) * longe, h * 0.52 + Math.sin(ang) * longe * 0.7 + s * s * 160);
      g.rotate(ang + s * 9);
      g.scale(1, Math.cos(s * 14 + i));
      g.fillStyle = i % 6 === 5 ? '#ffd23f' : LETRAS[i % 5][1];
      g.fillRect(-7, -4, 14, 9);
      g.restore();
    }
    g.globalAlpha = 1;
  },
};
