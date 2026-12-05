// One-off script: synthesizes static/sounds/timer-end.wav (3 short beeps).
// Not part of the app runtime — run once with `bun run scripts/generate-timer-sound.ts`.
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const sampleRate = 44100;
const beepFreq = 880;
const beepDurationSec = 0.22;
const gapDurationSec = 0.12;
const beepCount = 3;

const beepSamples = Math.floor(sampleRate * beepDurationSec);
const gapSamples = Math.floor(sampleRate * gapDurationSec);
const totalSamples = beepCount * beepSamples + (beepCount - 1) * gapSamples;

const pcm = new Int16Array(totalSamples);
let cursor = 0;
for (let beep = 0; beep < beepCount; beep++) {
  for (let i = 0; i < beepSamples; i++) {
    const t = i / sampleRate;
    // Simple attack/release envelope so the beep doesn't click at the edges.
    const envelope = Math.min(1, i / 200, (beepSamples - i) / 200);
    const sample = Math.sin(2 * Math.PI * beepFreq * t) * envelope * 0.6;
    pcm[cursor++] = Math.round(sample * 32767);
  }
  if (beep < beepCount - 1) {
    cursor += gapSamples;
  }
}

const blockAlign = 2; // mono, 16-bit
const byteRate = sampleRate * blockAlign;
const dataSize = pcm.length * 2;
const buffer = Buffer.alloc(44 + dataSize);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20); // PCM
buffer.writeUInt16LE(1, 22); // mono
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(byteRate, 28);
buffer.writeUInt16LE(blockAlign, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(dataSize, 40);

for (let i = 0; i < pcm.length; i++) {
  buffer.writeInt16LE(pcm[i], 44 + i * 2);
}

const outDir = join(import.meta.dir, '..', 'static', 'sounds');
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'timer-end.wav');
writeFileSync(outPath, buffer);
console.log(`Wrote ${outPath} (${buffer.length} bytes)`);
