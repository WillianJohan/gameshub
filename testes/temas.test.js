import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { JOGOS } from '../dados/jogos.js';
import { temaDe } from '../temas/indice.js';

// canvas de mentira que reclama de número inválido
const falso = () => new Proxy({}, { get: (_, k) => (...a) => { for (const v of a) assert.ok(typeof v !== 'number' || Number.isFinite(v), `${String(k)}(${a})`); }, set: () => true });
const pasta = join(import.meta.dirname, '..', 'temas');

test('cada jogo tem um tema só dele, com o estilo carregado', async () => {
  const estilos = await readFile(join(pasta, 'temas.css'), 'utf8');
  for (const j of JOGOS) {
    assert.equal(temaDe(j).id, j.id);
    await access(join(pasta, `${j.id}.css`));
    assert.ok(estilos.includes(`${j.id}.css`), j.id);
  }
  assert.equal(temaDe({ id: 'jogo-novo' }).id, 'padrao');
});
test('a troca nunca faz conta quebrada, em pé ou deitado, indo ou voltando', () => {
  for (const jogo of [...JOGOS, { id: 'jogo-novo' }])
    for (const [w, h] of [[390, 844], [1280, 720]])
      for (const espelhado of [false, true]) {
        const tema = temaDe(jogo);
        const m = espelhado ? (x) => w - x : (x) => x;
        for (let t = 0; t <= 1; t += 0.05) {
          assert.doesNotMatch(tema.recorte(t, w, h, m), /NaN|undefined|Infinity/, tema.id);
          tema.pinta(falso(), t, w, h, { espelhado });
        }
      }
});
