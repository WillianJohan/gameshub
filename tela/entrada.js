// Teclado e controle viram as mesmas ações: esquerda, direita, cima, baixo, confirma, volta, perfil e guia.
const TECLAS = { ArrowLeft: 'esquerda', ArrowRight: 'direita', ArrowUp: 'cima', ArrowDown: 'baixo', Enter: 'confirma', Escape: 'volta', Backspace: 'volta' };
const BOTOES = { 0: 'confirma', 1: 'volta', 3: 'perfil', 12: 'cima', 13: 'baixo', 14: 'esquerda', 15: 'direita', 16: 'guia' };
const REPETE = 260;

export function ouvir(agir) {
  addEventListener('keydown', (e) => {
    const acao = TECLAS[e.key];
    const escrevendo = e.target.matches?.('input') && !['Enter', 'Escape'].includes(e.key);
    if (acao && !escrevendo && agir(acao, true)) e.preventDefault();
  });

  let antes = new Set();
  let desde = 0;
  function olhar() {
    const agora = new Set();
    for (const c of navigator.getGamepads?.() ?? []) {
      if (!c) continue;
      for (const [i, acao] of Object.entries(BOTOES)) if (c.buttons[i]?.pressed) agora.add(acao);
      // sem botão de guia no navegador, View e Menu juntos fazem o mesmo
      if (c.buttons[8]?.pressed && c.buttons[9]?.pressed) agora.add('guia');
      const [x = 0, y = 0] = c.axes;
      if (Math.abs(x) > 0.6) agora.add(x < 0 ? 'esquerda' : 'direita');
      else if (Math.abs(y) > 0.6) agora.add(y < 0 ? 'cima' : 'baixo');
    }
    const t = performance.now();
    for (const acao of agora) {
      const segurando = antes.has(acao);
      if (segurando && !(['esquerda', 'direita'].includes(acao) && t - desde > REPETE)) continue;
      desde = t;
      agir(acao);
    }
    antes = agora;
    requestAnimationFrame(olhar);
  }
  requestAnimationFrame(olhar);
}
