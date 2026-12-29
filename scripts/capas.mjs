// Refaz as capas a partir dos jogos que estão no ar. É um roteiro de Playwright: exporta uma função que recebe a página.
// `prepara` deixa a tela do jogo no ponto; `soCena` esconde menus e deixa só o canvas; `corte` é o pedaço fotografado.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE = 'https://willianjohan.github.io';
const PASTA = join(import.meta.dirname, '..', 'capas');
// a capa do Stitchlight é a arte da página do itch.io, que mora no repositório do jogo, clonado ao lado deste
const ARTE = process.env.CAPA_STITCHLIGHT ?? join(import.meta.dirname, '..', '..', 'endless-nightmare', 'publicar', 'itch', 'capa.jpg');
const FOTOS = {
  hexaland: { soCena: true, corte: { x: 0, y: 40, width: 860, height: 645 } },
  'mare-brava': { soCena: true, corte: { x: 240, y: 90, width: 800, height: 600 } },
  'sucata-brava': { soCena: true, corte: { x: 107, y: 0, width: 1067, height: 800 } },
  bingaco: { prepara: (p) => p.getByText('O jogo marca pra mim').click(), corte: { x: 400, y: 62, width: 480, height: 360 } },
};

export default async (p) => {
  await p.setViewportSize({ width: 860, height: 645 });
  await p.setContent(`<body style="margin:0"><img style="width:100vw;height:100vh;object-fit:cover" src="data:image/jpeg;base64,${await readFile(ARTE, 'base64')}">`);
  await p.screenshot({ path: join(PASTA, 'stitchlight.jpg'), type: 'jpeg', quality: 82 });
  await p.setViewportSize({ width: 1280, height: 800 });
  for (const [id, { prepara, soCena, corte }] of Object.entries(FOTOS)) {
    await p.goto(`${SITE}/${id}/`);
    await p.waitForTimeout(6000);
    await prepara?.(p);
    if (soCena) {
      // o jogo é o maior canvas; os outros são retratos dentro dos menus
      await p.evaluate(() => [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth - a.clientWidth)[0].setAttribute('data-cena', ''));
      await p.addStyleTag({ content: 'body *:not([data-cena]){visibility:hidden!important} [data-cena]{visibility:visible!important}' });
    }
    await p.waitForTimeout(2500);
    await p.screenshot({ path: join(PASTA, `${id}.jpg`), type: 'jpeg', quality: 82, clip: corte, timeout: 60000 });
  }
  return 'capas prontas';
};
