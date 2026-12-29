// A janela do avatar: o nome, sortear outro e voltar ao de antes.
import { desenhar } from './avatar/desenho.js';
import { TAMANHO_DO_NOME, limparNome, salvar, sortear } from './avatar/sorteio.js';
import { tocar } from './som.js';

export function criarEditor(perfil, aoMudar) {
  const janela = document.getElementById('editor');
  const boneco = document.getElementById('editor-boneco');
  const nome = document.getElementById('editor-nome');
  const botao = (faz) => janela.querySelector(`[data-faz=${faz}]`);
  nome.maxLength = TAMANHO_DO_NOME;
  let anterior = null;

  function trocar(pecas) {
    anterior = perfil.pecas;
    perfil.pecas = pecas;
    boneco.innerHTML = desenhar(perfil.pecas);
    botao('desfazer').disabled = false;
    tocar('sorteia');
    gravar();
  }
  function gravar() {
    salvar(perfil);
    aoMudar();
  }
  botao('sortear').onclick = () => trocar(sortear());
  botao('desfazer').onclick = () => trocar(anterior);
  botao('pronto').onclick = () => janela.close();
  nome.onchange = () => {
    perfil.nome = limparNome(nome.value) || perfil.nome;
    nome.value = perfil.nome;
    gravar();
  };
  nome.onkeydown = (e) => e.key === 'Enter' && (e.preventDefault(), nome.blur());
  janela.addEventListener('close', () => tocar('volta'));

  return () => {
    boneco.innerHTML = desenhar(perfil.pecas);
    nome.value = perfil.nome;
    janela.showModal();
    botao('sortear').focus();
    tocar('abre');
  };
}
