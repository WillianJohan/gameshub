import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { JOGOS, enderecoDe } from '../dados/jogos.js';

test('todo jogo tem capa, textos e endereço ao lado do hub', async () => {
  assert.equal(new Set(JOGOS.map((j) => j.id)).size, JOGOS.length);
  for (const j of JOGOS) {
    await access(join(import.meta.dirname, '..', 'capas', `${j.id}.jpg`));
    assert.ok(j.nome && j.frase && j.gente && /^#[0-9a-f]{6}$/.test(j.cor), j.id);
    assert.equal(new URL(enderecoDe(j), 'https://a.b/gameshub/').href, `https://a.b/${j.id}/`);
  }
});
