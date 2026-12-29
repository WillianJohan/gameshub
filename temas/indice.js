// Os temas, pelo id do jogo. Jogo sem tema usa o padrão, tingido pela `cor` dele em dados/jogos.js.
//
// Um tema é: `fundo`, o desenho parado (HTML); `dura`, em ms; `recorte(t, w, h, m)`, o caminho SVG do pedaço do fundo novo que já
// aparece, com m(x) espelhando o x quando se volta na fila; e `pinta(g, t, w, h, { espelhado })`, o efeito no canvas, já espelhado.
// Opcionais: `som`, um nome de som.js, e `impacto`, o momento (0 a 1) em que o painel treme. As cores e molduras ficam no .css ao lado.
import bingaco from './bingaco.js';
import hexaland from './hexaland.js';
import mareBrava from './mare-brava.js';
import padrao from './padrao.js';
import stitchlight from './stitchlight.js';
import sucataBrava from './sucata-brava.js';

const TEMAS = { stitchlight, hexaland, 'mare-brava': mareBrava, 'sucata-brava': sucataBrava, bingaco };
export const temaDe = (jogo) => (Object.hasOwn(TEMAS, jogo.id) ? { id: jogo.id, ...TEMAS[jogo.id] } : { id: 'padrao', ...padrao });
