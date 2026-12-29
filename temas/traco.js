// Contas que as transições dividem. Todas pensam na troca vindo da direita; quem chama espelha quando é o contrário.
export const TAU = Math.PI * 2;
export const prende = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const suave = (t) => t * t * (3 - 2 * t);
export const acelera = (t) => t * t * t;
// acaso que se repete: a mesma peça cai no mesmo lugar em todos os quadros da animação
export const sorte = (i) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
// Uma folha do cenário, de 1600 x 900, cobrindo a tela. O que se mexe vai numa folha à parte, com a animação na folha inteira:
// assim o navegador só desliza uma imagem pronta, em vez de redesenhar o cenário a cada quadro.
export const folha = (desenho, classe = '', atraso = 0) => `<svg class="folha ${classe}" style="animation-delay:${atraso}s" viewBox="0 0 1600 900">${desenho}</svg>`;
const n = (v) => Math.round(v * 10) / 10;
export const poligono = (pontos) => `M${pontos.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
export const circulo = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
export function traca(g, pontos) {
  g.beginPath();
  pontos.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
}
export function risca(g, pontos, grossura, cor) {
  traca(g, pontos);
  g.lineWidth = grossura;
  g.strokeStyle = cor;
  g.stroke();
}
