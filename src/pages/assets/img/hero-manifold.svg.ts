import { cameraDistance, createManifold, fieldHeight, fieldWidth } from '@utils/hero-manifold';
import type { APIRoute } from 'astro';

// A cacheable still is available during the dynamic import, without WebGL or JavaScript.
export const GET: APIRoute = () => {
  const { positions, magnitudes } = createManifold(true);
  const paths: string[][] = [[], [], [], []];
  for (let i = 0; i < magnitudes.length; i++) {
    const z = positions[i * 3 + 2];
    const perspective = cameraDistance / (cameraDistance - z);
    const x = Math.round(100 * (fieldWidth / 2 + positions[i * 3] * perspective));
    const y = Math.round(100 * (fieldHeight / 2 - positions[i * 3 + 1] * perspective));
    const tone = Math.max(0, Math.min(3, Math.floor(1.4 + z + magnitudes[i])));
    paths[tone].push(`M${x} ${y}h.01`);
  }
  const dots = paths
    .map(
      (path, index) =>
        `<path d="${path.join('')}" opacity="${0.36 + 0.19 * index}" stroke-width="${2.2 + 0.5 * index}"/>`,
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fieldWidth * 100} ${fieldHeight * 100}" fill="none" stroke="#e2e8f0" stroke-linecap="round">${dots}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
