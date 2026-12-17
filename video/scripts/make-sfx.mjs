// Synthesises the reel's sound effects as 16-bit mono WAVs. No downloads, deterministic.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RATE = 44100;
const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/sfx");

// small seeded PRNG so every run writes identical files
let seed = 20261125;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0xffffffff;
};

const render = (seconds, fn) => {
  const n = Math.floor(seconds * RATE);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = fn(i / RATE, i / n);
  return out;
};

const wav = (samples) => {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(RATE, 24);
  buf.writeUInt32LE(RATE * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  return buf;
};

// noise through a one-pole low-pass whose cutoff sweeps up then down = air moving past
const whoosh = (seconds, peakHz) => {
  let lp = 0;
  return render(seconds, (_t, p) => {
    const env = Math.sin(Math.PI * p) ** 2;
    const cutoff = 300 + peakHz * Math.sin(Math.PI * p) ** 1.5;
    const a = 1 - Math.exp((-2 * Math.PI * cutoff) / RATE);
    lp += a * (rand() * 2 - 1 - lp);
    return lp * env * 0.9;
  });
};

// sine with a falling pitch
const drop = (seconds, from, to, decay, gain) => {
  let phase = 0;
  return render(seconds, (t, p) => {
    const f = to + (from - to) * Math.exp(-p * 6);
    phase += (2 * Math.PI * f) / RATE;
    const attack = Math.min(1, t / 0.004);
    return Math.sin(phase) * Math.exp(-t * decay) * attack * gain;
  });
};

const sounds = {
  whoosh: whoosh(0.42, 2600),
  swipe: whoosh(0.24, 4200),
  pop: drop(0.14, 720, 210, 34, 0.8),
  tick: drop(0.035, 2400, 1700, 150, 0.6),
  thump: drop(0.5, 130, 46, 9, 0.95),
};

await mkdir(outDir, { recursive: true });
for (const [name, samples] of Object.entries(sounds)) {
  await writeFile(path.join(outDir, `${name}.wav`), wav(samples));
  console.log(`${name}.wav  ${(samples.length / RATE).toFixed(2)}s`);
}
