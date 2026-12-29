// Os jogos do hub, na ordem em que aparecem. Para pôr um jogo novo: uma linha aqui e uma capa 4:3 em capas/<id>.jpg.
// `id` é a pasta do jogo no mesmo endereço do hub (willianjohan.github.io/<id>/). `cor` tinge o painel quando ele está na frente.
export const JOGOS = [
  { id: 'stitchlight', nome: 'Stitchlight', cor: '#a8323f', frase: 'Sobreviva num mundo infinito que vira do avesso toda noite.', gente: 'Sozinho ou com amigos' },
  { id: 'hexaland', nome: 'Hexaland', cor: '#3f8f3a', frase: 'Conquiste o mapa de hexágonos e derrube o nexus rival.', gente: 'Até 6 pessoas' },
  { id: 'mare-brava', nome: 'Maré Brava', cor: '#0f79ad', frase: 'Você pilota o navio pirata, e ele briga sozinho.', gente: 'Até 4 pessoas' },
  { id: 'sucata-brava', nome: 'Sucata Brava', cor: '#b8601f', frase: 'Corrida e briga de naves de sucata, rente ao chão.', gente: 'Até 6 pessoas' },
  { id: 'bingaco', nome: 'Bingaço', cor: '#8a1c52', frase: 'Bingo de cassino com foguete, baús e fichas de brincadeira.', gente: 'Sozinho' },
];

export const jogoDe = (id) => JOGOS.find((j) => j.id === id);
// vale na raiz do GitHub Pages e no servidor local, porque o hub sempre mora numa pasta ao lado das dos jogos
export const enderecoDe = (jogo) => `../${jogo.id}/`;
