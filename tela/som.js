// Os sons do painel, feitos na hora: nenhum arquivo para baixar.
import { guardar, ler } from './guardado.js';

let ctx = null;
let ligado = ler('som', true);

function nota(de, ate, dura, volume, atraso = 0) {
  const t = ctx.currentTime + atraso;
  const o = ctx.createOscillator();
  const v = ctx.createGain();
  o.frequency.setValueAtTime(de, t);
  o.frequency.exponentialRampToValueAtTime(ate, t + dura);
  v.gain.setValueAtTime(volume, t);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(v).connect(ctx.destination);
  o.start(t);
  o.stop(t + dura);
}
const SONS = {
  passa: () => nota(520, 760, 0.09, 0.07),
  fim: () => nota(190, 140, 0.12, 0.08),
  abre: () => [392, 587, 784].forEach((f, i) => nota(f, f * 1.01, 0.32, 0.07, i * 0.07)),
  volta: () => [587, 392].forEach((f, i) => nota(f, f * 0.99, 0.2, 0.06, i * 0.07)),
  sorteia: () => [660, 880, 740, 990].forEach((f, i) => nota(f, f, 0.08, 0.05, i * 0.05)),
};
export function tocar(nome) {
  if (!ligado) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    SONS[nome]();
  } catch {
    /* navegador sem áudio: o painel segue mudo */
  }
}
export const somLigado = () => ligado;
export function trocarSom() {
  ligado = !ligado;
  guardar('som', ligado);
  tocar('passa');
}
