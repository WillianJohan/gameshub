// As peças do boneco. Cada lista é um sorteio: peça nova entra aqui e já aparece nos próximos bonecos.
// O corpo usa o pé em (0, 0) e o pescoço em -62; a cabeça tem o próprio zero no pescoço e vai até -103.
import { TINTA, curva, espelho, forma, oval, risco } from './traco.js';

// [pano, sombra do pano, miolo da orelha]
export const PELES = {
  creme: ['#f0cf98', '#c79663', '#d4837a'],
  laranja: ['#f08a3c', '#b8542a', '#43232c'],
  noite: ['#564b69', '#352c45', '#b0596a'],
  brejo: ['#93c65a', '#5a8f45', '#d9e39a'],
  ceu: ['#86acd0', '#547099', '#d19bab'],
  neve: ['#fbf0e2', '#cdb9bd', '#e59a98'],
  uva: ['#a07ad0', '#6b4a9c', '#f0a7c4'],
  menta: ['#7fd0bb', '#46907f', '#f6e3b8'],
};
// [roupa, sombra da roupa, enfeite]
export const ROUPAS = {
  tijolo: ['#b04a4c', '#7c2c3c', '#f4d9a6'],
  petroleo: ['#2f837a', '#1e5853', '#f2c14e'],
  marinho: ['#3f4f86', '#283258', '#ffdf6a'],
  musgo: ['#6d8a45', '#475f30', '#f6e6cd'],
  mostarda: ['#e3a73a', '#aa7224', '#7c2c3c'],
  ameixa: ['#7a4a86', '#50305c', '#f3b6c8'],
  coral: ['#ea7161', '#b04848', '#fff2dc'],
  cinza: ['#5a6070', '#3b3f4d', '#a6e34a'],
};
export const BOTOES = { roxo: ['#3b2d4c', '#65507c'], ouro: ['#c98a2c', '#f0c040'], mar: ['#28607c', '#4c9cc0'], sangue: ['#7c2f3c', '#d2485e'], folha: ['#3d6b34', '#86bb55'] };

export const ORELHAS = {
  coelho: ([c1, c2, dentro]) =>
    forma([[-46, -88], [-58, -140], [-40, -172], [-20, -142], [-14, -92]], c1) + oval(-37, -134, 8, 25, dentro, -3) +
    forma([[14, -94], [18, -138], [40, -158], [66, -142], [76, -112, 1], [50, -120], [46, -88]], c2),
  gato: ([c1, c2, dentro]) =>
    forma([[-60, -66], [-60, -142, 1], [-8, -98]], c1) + forma([[-50, -86], [-51, -120, 1], [-24, -98]], dentro) +
    forma([[14, -98], [64, -140, 1], [68, -64]], c2) + forma([[30, -98], [57, -120, 1], [59, -84]], dentro),
  urso: ([c1, c2, dentro]) => oval(-44, -96, 25, 25, c1) + oval(-44, -96, 13, 13, dentro) + oval(54, -94, 24, 24, c2) + oval(54, -94, 12, 12, dentro),
  rato: ([c1, , dentro]) => espelho((s) => oval(s * 62 + 4, -96, 36, 36, c1) + oval(s * 63 + 4, -96, 23, 23, dentro)),
  chifres: () =>
    espelho((s) => forma([[s * 20 + 4, -92, 1], [s * 40 + 4, -124], [s * 34 + 4, -158, 1], [s * 66 + 4, -128], [s * 56 + 4, -76, 1]], '#f4e4c0') + risco([[s * 38 + 4, -108], [s * 56 + 4, -112]], 3, '#b59a6c')),
  sapo: ([c1]) => oval(-34, -98, 25, 23, c1) + oval(44, -98, 24, 22, c1),
  ovelha: ([c1]) => espelho((s) => forma([[s * 50 + 4, -74], [s * 100 + 4, -76], [s * 104 + 4, -52], [s * 58 + 4, -44]], c1)),
  juba: ([, c2], roupa) =>
    Array.from({ length: 13 }, (_, i) => {
      const a = (i / 13) * Math.PI * 2;
      return oval(Math.round(4 + Math.cos(a) * 66), Math.round(-50 + Math.sin(a) * 56), 22, 22, i % 2 ? c2 : roupa[0]);
    }).join(''),
};

const botao = (x, y, [fora, dentro]) =>
  oval(x, y, 20, 22, TINTA) + oval(x, y, 16.5, 18.5, fora) + oval(x + 1, y, 11, 12.5, dentro) + risco([[x - 6, y - 7], [x + 6, y + 7]], 4, '#fbeed6') + risco([[x + 6, y - 7], [x - 6, y + 7]], 4, '#fbeed6');
const olho = (x, y, iris) =>
  `<g class="olho">${oval(x, y, 17, 25, TINTA)}${oval(x, y, 14, 21.5, '#fffaf0')}${oval(x + 4, y + 3, 8.5, 15, iris)}${oval(x + 4, y + 3, 4.5, 9, TINTA)}${oval(x + 1, y - 4, 3.6, 4.8, '#fff')}</g>`;
export const OLHARES = {
  classico: (b) => botao(-2, -50, b) + olho(46, -50, TINTA),
  trocado: (b) => olho(-2, -50, b[1]) + botao(46, -50, b),
  botoes: (b) => botao(-2, -50, b) + botao(46, -50, b),
  atento: (b) => olho(-2, -50, b[1]) + olho(46, -50, b[1]),
  costurado: (b) => risco([[-12, -60], [8, -40]], 6.5) + risco([[8, -60], [-12, -40]], 6.5) + olho(46, -50, b[0]),
};
export const BOCAS = {
  cosida: () => curva('M-10 -17Q18 -2 48 -18', 4.5) + [[2, -20, -5], [19, -16, -2], [35, -20, -6]].map(([x, a, b]) => risco([[x, a], [x + 1, b]], 3)).join(''),
  gatinho: () => curva('M8 -17Q16 -4 25 -16Q34 -4 42 -17', 4),
  dentinho: () => curva('M2 -18Q22 -8 44 -19', 4.5) + forma([[16, -13, 1], [27, -13, 1], [26, -2, 1], [17, -2, 1]], '#fffaf0'),
  risada: () => forma([[0, -20, 1], [46, -21, 1], [38, -4], [22, 1], [8, -5]], TINTA) + forma([[14, -5], [24, -9], [34, -5], [24, -1]], '#e0607a'),
  presas: () => curva('M0 -16Q22 -8 46 -17', 4.5) + forma([[8, -14, 1], [17, -12, 1], [12, -2, 1]], '#fffaf0') + forma([[30, -12, 1], [39, -14, 1], [35, -2, 1]], '#fffaf0'),
};
export const MARCAS = {
  nenhuma: () => '',
  remendo: (r) => forma([[-44, -112, 1], [-4, -112, 1], [-8, -78, 1], [-44, -74, 1]], r[0]) + [[-7, -90], [-9, -80]].map(([x, y]) => risco([[x - 6, y], [x + 7, y - 1]], 3)).join('') + [-20, -34].map((x) => risco([[x, -82], [x + 1, -69]], 3)).join(''),
  bochechas: () => oval(-34, -22, 11, 7, '#e8857c') + oval(62, -22, 7, 7, '#e8857c'),
  focinho: () => forma([[-34, 14], [-8, -24], [22, -32], [50, -26], [80, -34], [60, 20]], '#fbeed6'),
  sardas: () => [[-34, -30], [-26, -22], [-38, -18], [62, -28]].map(([x, y]) => oval(x, y, 3, 3, TINTA)).join(''),
};
export const CHAPEUS = {
  nenhum: () => '',
  gorro: (r) => forma([[-62, -76], [-52, -112], [4, -134], [60, -112], [70, -76], [4, -88]], r[0]) + forma([[-68, -86], [4, -102], [76, -86], [74, -68], [4, -82], [-66, -68]], r[2]) + oval(4, -136, 15, 15, r[2]),
  fone: (r) => curva('M-60 -58C-66 -132 74 -134 70 -58', 15) + curva('M-60 -58C-66 -132 74 -134 70 -58', 8, r[2]) + oval(-60, -50, 16, 24, TINTA) + oval(-60, -50, 12, 20, r[0]) + oval(70, -50, 12, 23, TINTA) + oval(70, -50, 8, 19, r[0]),
  coroa: () => forma([[-34, -88, 1], [-42, -134, 1], [-16, -116, 1], [4, -144, 1], [24, -116, 1], [50, -134, 1], [44, -88, 1]], '#f2c14e') + oval(4, -106, 6, 7, '#d2485e') + oval(-22, -103, 4, 5, '#4c9cc0') + oval(29, -103, 4, 5, '#4c9cc0'),
  flor: () => [0, 1, 2, 3, 4].map((i) => oval(Math.round(-40 + Math.cos(i * 1.257) * 12), Math.round(-92 + Math.sin(i * 1.257) * 12), 10, 10, '#f3778a')).join('') + oval(-40, -92, 7, 7, '#ffcf52'),
  cartola: (r) => forma([[-32, -94, 1], [-36, -156, 1], [44, -158, 1], [40, -94, 1]], '#3a3148') + forma([[-33, -110, 1], [41, -110, 1], [40, -94, 1], [-32, -94, 1]], r[0]) + forma([[-60, -92], [4, -102], [68, -92], [60, -82], [4, -90], [-54, -80]], '#3a3148'),
  laco: (r) => forma([[4, -104, 1], [-28, -126], [-32, -90], [4, -100, 1], [38, -90], [36, -126]], r[0]) + oval(4, -104, 9, 10, r[2]),
};
export const DETALHES = {
  liso: () => '',
  listras: (r) => [-52, -36, -20].map((y) => curva(`M-36 ${y}Q0 ${y + 9} 38 ${y}`, 6, r[2])).join(''),
  botoes: (r) => risco([[4, -66], [5, -8]], 3, r[1]) + [-48, -32].map((y) => oval(4, y, 4.5, 4.5, r[2])).join(''),
  bolso: (r) => forma([[-12, -36, 1], [22, -36, 1], [19, -14], [-9, -14]], r[2]) + curva('M-8 -30L18 -30', 2.5, r[1]),
  estrela: (r) => forma([[4, -54, 1], [9, -42, 1], [22, -41, 1], [12, -32, 1], [16, -19, 1], [4, -26, 1], [-8, -19, 1], [-4, -32, 1], [-14, -41, 1], [-1, -42, 1]], r[2]),
};
export const PESCOCOS = {
  nenhum: () => '',
  cachecol: (r) => forma([[14, -54, 1], [31, -56, 1], [36, -20, 1], [27, -26, 1], [18, -18, 1]], r[1]) + forma([[-30, -68], [0, -58], [34, -68], [38, -54], [6, -44], [-32, -54]], r[2]),
  gravata: (r) => forma([[4, -58, 1], [-18, -68], [-18, -48], [4, -56, 1], [26, -48], [26, -68]], r[2]) + oval(4, -57, 5, 6, r[1]),
};
export const CAUDAS = {
  nenhuma: () => '',
  gato: ([c1]) => curva('M-18 -20C-70 -8 -98 -40 -74 -84', 15, c1),
  raposa: ([c1]) => forma([[-20, -26], [-58, -6], [-94, -28], [-100, -76, 1], [-70, -58], [-34, -50]], c1) + forma([[-100, -76, 1], [-72, -58], [-78, -40], [-96, -44]], '#fbeed6'),
  pompom: ([, c2]) => oval(-40, -20, 15, 15, c2),
};
