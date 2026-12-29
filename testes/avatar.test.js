import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import * as P from '../tela/avatar/pecas.js';
import { desenhar } from '../tela/avatar/desenho.js';
import { carregar, consertar, limparNome, salvar, sortear } from '../tela/avatar/sorteio.js';

beforeEach(() => {
  const m = new Map();
  globalThis.localStorage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
});

test('o avatar sorteado na primeira visita é o mesmo na segunda', () => {
  assert.deepEqual(carregar(), carregar());
});
test('o que a pessoa muda continua valendo', () => {
  const p = carregar();
  p.nome = 'Johan';
  p.pecas.orelhas = 'sapo';
  salvar(p);
  assert.equal(carregar().nome, 'Johan');
  assert.equal(carregar().pecas.orelhas, 'sapo');
});
test('guardado estragado ou com peça que não existe mais vira um boneco válido', () => {
  localStorage.setItem('gameshub.avatar', '{quebrado');
  desenhar(carregar().pecas);
  const c = consertar({ ...sortear(), pele: 'neve', chapeu: 'sumiu', boca: 'constructor' });
  assert.equal(c.pele, 'neve');
  assert.ok(Object.hasOwn(P.CHAPEUS, c.chapeu) && Object.hasOwn(P.BOCAS, c.boca));
});
test('toda peça desenha sem buraco', () => {
  const listas = { pele: P.PELES, roupa: P.ROUPAS, botao: P.BOTOES, orelhas: P.ORELHAS, olhar: P.OLHARES, boca: P.BOCAS, marca: P.MARCAS, chapeu: P.CHAPEUS, detalhe: P.DETALHES, pescoco: P.PESCOCOS, cauda: P.CAUDAS };
  assert.deepEqual(Object.keys(sortear()).sort(), Object.keys(listas).sort());
  for (const [parte, lista] of Object.entries(listas))
    for (const peca of Object.keys(lista)) assert.doesNotMatch(desenhar({ ...sortear(), [parte]: peca }), /undefined|NaN/, `${parte}: ${peca}`);
});
test('nome sem espaço sobrando e no tamanho', () => {
  assert.equal(limparNome('  a   b '), 'a b');
  assert.equal(limparNome('x'.repeat(50)).length, 20);
});
