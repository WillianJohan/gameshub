// O traço do Stitchlight em SVG: forma macia, em que o ponto com terceiro valor 1 é quina, e risco de caneta.
export const TINTA = '#150f1d';
const n = (v) => Math.round(v * 10) / 10;

export function caminho(pontos) {
  const t = pontos.length;
  let d = `M${n(pontos[0][0])} ${n(pontos[0][1])}`;
  for (let i = 0; i < t; i++) {
    const [p0, p1, p2, p3] = [pontos[(i - 1 + t) % t], pontos[i], pontos[(i + 1) % t], pontos[(i + 2) % t]];
    const a = p1[2] ? [0, 0] : [(p2[0] - p0[0]) * 0.18, (p2[1] - p0[1]) * 0.18];
    const b = p2[2] ? [0, 0] : [(p3[0] - p1[0]) * 0.18, (p3[1] - p1[1]) * 0.18];
    d += `C${n(p1[0] + a[0])} ${n(p1[1] + a[1])} ${n(p2[0] - b[0])} ${n(p2[1] - b[1])} ${n(p2[0])} ${n(p2[1])}`;
  }
  return `${d}Z`;
}
export const forma = (pontos, cor) => `<path d="${caminho(pontos)}" fill="${cor}"/>`;
export const oval = (x, y, a, b, cor, giro = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${cor}"${giro ? ` transform="rotate(${giro} ${x} ${y})"` : ''}/>`;
export const risco = (pontos, grossura, cor = TINTA) =>
  `<polyline points="${pontos.map((p) => p.join(' ')).join(' ')}" fill="none" stroke="${cor}" stroke-width="${grossura}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const curva = (d, grossura, cor = TINTA) =>
  `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${grossura}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const espelho = (fn) => fn(-1) + fn(1);
