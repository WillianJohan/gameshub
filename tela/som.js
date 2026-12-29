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
function chiado(dura, volume, de, ate, atraso = 0) {
  const t = ctx.currentTime + atraso;
  const buf = ctx.createBuffer(1, ctx.sampleRate * dura, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const o = ctx.createBufferSource();
  o.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(de, t);
  f.frequency.exponentialRampToValueAtTime(ate, t + dura);
  const v = ctx.createGain();
  v.gain.setValueAtTime(0.0001, t);
  v.gain.exponentialRampToValueAtTime(volume, t + dura * 0.3);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(f).connect(v).connect(ctx.destination);
  o.start(t);
}
const SONS = {
  // as trocas de tema
  costura: () => [0, 1, 2, 3, 4, 5].forEach((i) => (chiado(0.07, 0.12, 2400, 900, i * 0.14), nota(900 + i * 40, 700, 0.04, 0.025, i * 0.14 + 0.05))),
  casas: () => [392, 440, 523, 587, 659, 784].forEach((f, i) => nota(f, f * 1.02, 0.14, 0.05, i * 0.075)),
  mar: () => (chiado(1, 0.22, 300, 1500), chiado(0.6, 0.1, 2600, 900, 0.35)),
  chapa: () => (nota(70, 180, 0.4, 0.04), chiado(0.25, 0.25, 3200, 700, 0.42), [211, 337, 548].forEach((f) => nota(f, f * 0.97, 0.5, 0.05, 0.45))),
  bingo: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, f, 0.16, 0.05, 0.12 + i * 0.09)),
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
