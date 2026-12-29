// O avatar nasce sorteado e fica guardado no navegador, com o nome que a pessoa pode trocar.
import * as P from './pecas.js';
import { guardar, ler } from '../guardado.js';

const PECAS = {
  pele: P.PELES, roupa: P.ROUPAS, botao: P.BOTOES, orelhas: P.ORELHAS, olhar: P.OLHARES, boca: P.BOCAS,
  marca: P.MARCAS, chapeu: P.CHAPEUS, detalhe: P.DETALHES, pescoco: P.PESCOCOS, cauda: P.CAUDAS,
};
const NOMES = ['Botão', 'Retalho', 'Novelo', 'Carretel', 'Alfinete', 'Remendo', 'Dedal', 'Pompom', 'Farrapo', 'Agulha', 'Zíper', 'Fiapo'];
const JEITOS = ['Valente', 'Noturno', 'Feroz', 'Veloz', 'Gigante', 'Elétrico', 'Selvagem', 'Radiante', 'Imortal', 'Constante'];
export const TAMANHO_DO_NOME = 20;

const um = (lista, acaso) => lista[Math.floor(acaso() * lista.length)];
export const nomeSorteado = (acaso = Math.random) => `${um(NOMES, acaso)} ${um(JEITOS, acaso)}`;
export const sortear = (acaso = Math.random) => Object.fromEntries(Object.entries(PECAS).map(([k, lista]) => [k, um(Object.keys(lista), acaso)]));
export const limparNome = (texto) => String(texto ?? '').replace(/\s+/g, ' ').trim().slice(0, TAMANHO_DO_NOME);

// peça que saiu do catálogo é trocada por outra; o resto do boneco guardado fica como estava
export function consertar(guardado, acaso = Math.random) {
  const novo = sortear(acaso);
  for (const k of Object.keys(PECAS)) if (Object.hasOwn(PECAS[k], guardado?.[k])) novo[k] = guardado[k];
  return novo;
}
export function carregar() {
  const perfil = ler('avatar');
  const certo = { nome: limparNome(perfil?.nome) || nomeSorteado(), pecas: consertar(perfil?.pecas) };
  if (JSON.stringify(certo) !== JSON.stringify(perfil)) salvar(certo);
  return certo;
}
export const salvar = (perfil) => guardar('avatar', perfil);
