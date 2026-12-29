# Games Hub

Um painel de console no navegador: escolha um jogo, jogue ali mesmo e volte para escolher outro. Abra em
https://willianjohan.github.io/gameshub/

## Como funciona

- Cada jogo é uma página própria no mesmo endereço (`willianjohan.github.io/<jogo>/`). O hub abre essa página dentro dele,
  então o que já estava salvo no navegador continua valendo e jogo atualizado aparece atualizado.
- A aba na beira esquerda abre o menu do hub: continuar, tela cheia ou voltar ao painel. No controle é o botão Guia, ou
  View e Menu juntos.
- O avatar nasce sorteado, no traço do Stitchlight, e fica no `localStorage`, na chave `gameshub.avatar`. Tocar nele troca o nome ou sorteia outro.
- Funciona com toque, mouse, teclado e controle. `#stitchlight` no fim do endereço abre o jogo direto.

## Pôr um jogo novo

1. Uma linha em `dados/jogos.js`. Sem tema próprio, o painel fica tingido pela `cor` dela.
2. Uma capa 4:3 em `capas/<id>.jpg`. O `scripts/capas.mjs` refaz as atuais a partir dos jogos no ar.
3. Se quiser um tema: `temas/<id>.js` e `temas/<id>.css`, somados a `temas/indice.js` e `temas/temas.css`. O `indice.js` explica o que um
   tema tem.

O jogo precisa estar publicado em `willianjohan.github.io/<id>/`.

## Rodar

Sem dependências nem build. Precisa do Node só para servir e testar.

```bash
npm run dev    # http://127.0.0.1:7480/gameshub/, com os jogos vindos do site no ar
npm test
```

O GitHub Pages serve a `main`: todo push nela publica.

## Onde fica cada coisa

- `dados/jogos.js`: a lista de jogos.
- `tela/`: `principal.js` liga as peças; `vitrine.js` é a fila de quadros; `jogo.js`, o jogo aberto; `entrada.js`, teclado e controle.
- `temas/`: o cenário, a moldura e a troca de cada jogo. `tela/transicao.js` é quem roda a troca.
- `tela/avatar/`: `pecas.js` tem as peças do boneco, `desenho.js` monta e `sorteio.js` sorteia e guarda.
- `fontes/`: Blinker, Londrina Solid, Nunito, Pirata One, Saira Stencil One e Lilita One, sob a SIL Open Font License 1.1.
