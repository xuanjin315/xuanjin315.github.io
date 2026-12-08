// A single ribbon follows a figure-eight orbit. Its changing normal folds the two
// ends towards the viewer. The static image and the GPU use the same rest pose.
export const fieldWidth = 4.85;
export const fieldHeight = 3.6;
export const cameraDistance = 6.2;

const palette = [
  { limit: 0.09, rgb: 0xcfe8ff },
  { limit: 0.18, rgb: 0xe2e8f0 },
  { limit: 0.38, rgb: 0x71717a },
  { limit: 0.68, rgb: 0xcbd5e1 },
];

export function createManifold(compact: boolean) {
  const strands = compact ? 10 : 16;
  const samples = compact ? 90 : 150;
  const count = strands * samples;
  const positions = new Float32Array(count * 3);
  const colors = new Uint8Array(count * 3);
  const magnitudes = new Float32Array(count);
  const tau = 2 * Math.PI;
  let seed = 137;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let strand = 0; strand < strands; strand++) {
    for (let sample = 0; sample < samples; sample++) {
      const i = strand * samples + sample;
      const t = (tau * (sample + ((strand * 0.39) % 1) + random() * 0.34)) / samples;
      const u = (2 * (strand + (random() - 0.5) * 0.1)) / (strands - 1) - 1;
      const s = Math.sin(t);
      const c = Math.cos(t);
      const nx = -1.82 * Math.cos(2 * t + 0.19);
      const ny = 1.65 * c;
      const norm = Math.hypot(nx, ny);
      const twist = 2 * t + 0.8 + 0.45 * Math.sin(3 * t) + 0.45 * u;
      const width = (0.4 + 0.18 * c) * u * (1 + 0.45 * Math.cos(2 * t + 1));
      const x = 1.65 * s + (nx / norm) * width * Math.cos(twist);
      const y = 0.91 * Math.sin(2 * t + 0.19) + (ny / norm) * width * Math.cos(twist);
      const z = 0.39 * c + 0.13 * Math.cos(2 * t) + 0.94 * u * Math.sin(twist);
      const tiltedY = 0.87 * y - 0.49 * z;
      const tiltedZ = 0.49 * y + 0.87 * z;
      const tiltedX = 0.985 * x - 0.17 * tiltedZ;
      positions[i * 3] = 0.966 * tiltedX - 0.26 * tiltedY;
      positions[i * 3 + 1] = (0.26 * tiltedX + 0.966 * tiltedY) * 0.85;
      positions[i * 3 + 2] = 0.17 * x + 0.985 * tiltedZ;

      const hue = random();
      const color = palette.find(({ limit }) => hue < limit)?.rgb ?? 0xffffff;
      colors[i * 3] = color >> 16;
      colors[i * 3 + 1] = (color >> 8) & 255;
      colors[i * 3 + 2] = color & 255;
      magnitudes[i] = random();
    }
  }
  return { positions, colors, magnitudes };
}
