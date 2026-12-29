// Monta o boneco inteiro, em SVG, a partir das peças escolhidas.
import * as P from './pecas.js';
import { TINTA, caminho, forma, oval, risco } from './traco.js';

const CABECA = [[-64, -40], [-60, -78], [-30, -100], [14, -103], [54, -86], [70, -50], [60, -14], [28, 4], [-22, 4], [-54, -10]];
const CORPO = [[-22, -72, 1], [-37, -28], [-34, -12], [0, -7], [36, -12], [35, -30], [24, -72, 1]];
const recorte = (id, pontos) => `<clipPath id="${id}"><path d="${caminho(pontos)}"/></clipPath>`;

// a mesma peça toda em tinta e mais grossa: por trás das cores, vira o contorno da silhueta
const GROSSURA = 9;
export const emTinta = (svg) =>
  svg
    .replace(/fill="(?!none)[^"]*"/g, `fill="${TINTA}" stroke="${TINTA}" stroke-width="${GROSSURA}" stroke-linejoin="round"`)
    .replace(/fill="none" stroke="[^"]*" stroke-width="([\d.]+)"/g, (_, w) => `fill="none" stroke="${TINTA}" stroke-width="${Number(w) + GROSSURA}"`);

let quantos = 0;
export function desenhar(a) {
  const id = `boneco${++quantos}`;
  const pele = P.PELES[a.pele];
  const roupa = P.ROUPAS[a.roupa];
  const braco = (lado, classe) => {
    const [o, c, m] = lado < 0 ? [[-18, -60], [-30, -44], [-37, -30]] : [[20, -60], [34, -46], [39, -32]];
    return `<g class="${classe}">${risco([o, c, m], 14, roupa[1])}${oval(...m, 10, 10, pele[0])}</g>`;
  };
  const pecas = `
    <g class="cauda">${P.CAUDAS[a.cauda](pele)}</g>
    ${[-15, 17].map((x) => forma([[x - 9, -22, 1], [x - 10, -2], [x, 3], [x + 13, -1], [x + 9, -22, 1]], pele[1])).join('')}
    <g class="tronco">
      ${braco(-1, 'braco-esq')}
      ${forma(CORPO, roupa[0])}
      <g clip-path="url(#${id}c)">${forma([[-50, -80], [-16, -76], [-14, -30], [8, 0], [-50, 4]], roupa[1])}${P.DETALHES[a.detalhe](roupa)}</g>
      ${P.PESCOCOS[a.pescoco](roupa)}
      ${braco(1, 'braco-dir')}
      <g transform="translate(2 -62)"><g class="cabeca">
        ${P.ORELHAS[a.orelhas](pele, roupa)}
        ${forma(CABECA, pele[0])}
        <g clip-path="url(#${id}k)">${forma([[-80, -80], [-56, -76], [-46, -32], [-8, 0], [10, 12], [-80, 20]], pele[1])}${P.MARCAS[a.marca](roupa)}</g>
        ${P.OLHARES[a.olhar](P.BOTOES[a.botao])}
        ${forma([[17, -27], [31, -28], [24, -19]], TINTA)}
        ${P.BOCAS[a.boca]()}
        ${P.CHAPEUS[a.chapeu](roupa)}
      </g></g>
    </g>`;
  return `<svg viewBox="-120 -240 244 252" role="img" aria-label="Seu avatar"><defs>${recorte(`${id}c`, CORPO)}${recorte(`${id}k`, CABECA)}</defs><g>${emTinta(pecas)}</g><g>${pecas}</g></svg>`;
}
