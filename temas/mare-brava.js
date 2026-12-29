// Alto-mar. A maré sobe por cima de tudo, com espuma e respingo, e quando baixa o painel já é outro.
import { TAU, folha, poligono, risca, sorte, suave } from './traco.js';

const nivel = (t, h) => h + 70 - suave(t) * (h + 160);
const crista = (x, t, h) => nivel(t, h) + 26 * Math.sin(x / 130 + t * 9) + 12 * Math.sin(x / 47 - t * 13);
function beira(t, w, h, desce = 0) {
  const p = [];
  for (let x = -20; x <= w + 20; x += 14) p.push([x, crista(x, t, h) + desce]);
  return p;
}
const onda = (y, a, cor) => {
  // repete a cada 400 para o vaivém emendar sem degrau
  let d = `M-400 ${y}`;
  for (let x = -400; x < 2000; x += 400) d += `c100 ${-a} 100 ${-a} 200 0s100 ${a} 200 0`;
  return `<path d="${d}V1100H-400Z" fill="${cor}"/>`;
};

export default {
  dura: 1100,
  som: 'mar',
  fundo: [
    folha('<circle cx="1240" cy="250" r="150" fill="#ffe6a3" opacity=".9"/><circle cx="1240" cy="250" r="240" fill="#ffe6a3" opacity=".16"/>'),
    folha('<g fill="#fff" opacity=".22"><path d="M180 210q20-60 90-50 40-60 110-20 80-10 80 70z"/><path d="M820 130q16-46 70-38 30-46 84-16 62-8 62 54z"/></g>', 'nuvens'),
    folha(onda(560, 34, '#1779a8'), 'onda-a'),
    folha(onda(650, 44, '#0f618f'), 'onda-b'),
    folha(onda(760, 50, '#0b4a73'), 'onda-c'),
  ].join(''),
  recorte: (t, w, h) => poligono([...beira(t, w, h), [w + 20, h + 40], [-20, h + 40]]),
  pinta(g, t, w, h) {
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const topo = beira(t, w, h);
    g.beginPath();
    for (const [x, y] of topo) g.lineTo(x, y);
    g.lineTo(w + 20, h + 40);
    g.lineTo(-20, h + 40);
    g.fillStyle = `rgba(18,120,170,${0.6 * Math.sin(Math.PI * Math.min(1, t * 1.02))})`;
    g.fill();
    risca(g, topo, 26, '#7fe3e6');
    risca(g, beira(t, w, h, -7), 14, '#ffffff');
    g.globalAlpha = 0.6 * (1 - t);
    for (const d of [54, 112, 190]) risca(g, beira(t + d / 900, w, h, d), 5, '#c9f6f5');
    g.globalAlpha = 1;
    for (let i = 0; i < 34; i++) {
      const ciclo = (t * 2.2 + sorte(i)) % 1;
      const x = (sorte(i + 40) * 1.1 + ciclo * 0.05) * w;
      const y = crista(x, t, h) - Math.sin(ciclo * Math.PI) * (50 + sorte(i + 80) * 110);
      g.beginPath();
      g.arc(x, y, (3 + sorte(i + 7) * 8) * (1 - ciclo * 0.5), 0, TAU);
      g.fillStyle = i % 3 ? '#ffffff' : '#a5eef0';
      g.fill();
    }
  },
};
