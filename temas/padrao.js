// O tema de quem ainda não tem o seu: o painel tingido pela cor do jogo, com uma cortina lisa na troca.
import { poligono, suave } from './traco.js';

export default {
  dura: 500,
  fundo: `<svg class="folha" viewBox="0 0 1600 900"><g fill="#fff" opacity=".055"><path d="M-50 640C300 380 700 760 1650 260V-50H-50Z"/><path d="M-50 480C400 300 800 620 1650 120V-50H-50Z"/><path d="M-50 300C500 200 900 420 1650 0V-50H-50Z"/></g></svg>`,
  recorte(t, w, h, m) {
    const x = w * 1.2 * (1 - suave(t)) - w * 0.2;
    return poligono([[m(x + w * 0.2), 0], [m(w * 1.4), 0], [m(w * 1.4), h], [m(x), h]]);
  },
  pinta() {},
};
