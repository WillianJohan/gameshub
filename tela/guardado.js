// O que o hub guarda no navegador. Os jogos moram no mesmo endereço e dividem este localStorage: por isso o prefixo.
const PREFIXO = 'gameshub.';

export function ler(chave, padrao = null) {
  try {
    return JSON.parse(localStorage.getItem(PREFIXO + chave)) ?? padrao;
  } catch {
    return padrao;
  }
}
export function guardar(chave, valor) {
  try {
    localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
  } catch {
    /* navegação anônima ou espaço cheio: vale só até fechar a página */
  }
}
