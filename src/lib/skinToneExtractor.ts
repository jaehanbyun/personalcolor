import type { FaceLandmarks68 } from '@vladmandic/face-api';
import type { SkinToneResult } from '../types/color';

interface Point {
  x: number;
  y: number;
}

interface SamplingRegion {
  x: number;
  y: number;
  width: number;
  height: number;
}

function getLandmarkPoint(landmarks: FaceLandmarks68, index: number): Point {
  const pos = landmarks.positions[index];
  return { x: pos.x, y: pos.y };
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function getSkinRegions(
  landmarks: FaceLandmarks68,
  faceBox: { x: number; y: number; width: number; height: number },
): SamplingRegion[] {
  // Left cheek: midpoint between jaw points 2-3 and left eye point 36
  const leftJaw = midpoint(
    getLandmarkPoint(landmarks, 2),
    getLandmarkPoint(landmarks, 3),
  );
  const leftEye = getLandmarkPoint(landmarks, 36);
  const leftCheekCenter = midpoint(leftJaw, leftEye);

  // Right cheek: midpoint between jaw points 13-14 and right eye point 45
  const rightJaw = midpoint(
    getLandmarkPoint(landmarks, 13),
    getLandmarkPoint(landmarks, 14),
  );
  const rightEye = getLandmarkPoint(landmarks, 45);
  const rightCheekCenter = midpoint(rightJaw, rightEye);

  // Forehead: above eyebrow midpoint (points 21-22), toward top of face box
  const browMid = midpoint(
    getLandmarkPoint(landmarks, 21),
    getLandmarkPoint(landmarks, 22),
  );
  const foreheadCenter = {
    x: browMid.x,
    y: faceBox.y + faceBox.height * 0.1,
  };

  // Sample size: ~10% of face width
  const sampleSize = Math.round(faceBox.width * 0.1);

  return [leftCheekCenter, rightCheekCenter, foreheadCenter].map((center) => ({
    x: Math.round(center.x - sampleSize / 2),
    y: Math.round(center.y - sampleSize / 2),
    width: sampleSize,
    height: sampleSize,
  }));
}

function samplePixels(
  ctx: CanvasRenderingContext2D,
  region: SamplingRegion,
): [number, number, number][] {
  // Clamp region to canvas bounds
  const x = Math.max(0, region.x);
  const y = Math.max(0, region.y);
  const w = Math.min(region.width, ctx.canvas.width - x);
  const h = Math.min(region.height, ctx.canvas.height - y);

  if (w <= 0 || h <= 0) return [];

  const imageData = ctx.getImageData(x, y, w, h);
  const data = imageData.data;
  const pixels: [number, number, number][] = [];

  // Sample center 70% to avoid edge noise
  const marginX = Math.round(w * 0.15);
  const marginY = Math.round(h * 0.15);

  for (let py = marginY; py < h - marginY; py++) {
    for (let px = marginX; px < w - marginX; px++) {
      const i = (py * w + px) * 4;
      pixels.push([data[i], data[i + 1], data[i + 2]]);
    }
  }

  return pixels;
}

function removeOutliers(
  pixels: [number, number, number][],
): [number, number, number][] {
  if (pixels.length < 4) return pixels;

  // Calculate luminance for each pixel
  const withLum = pixels.map(([r, g, b]) => ({
    pixel: [r, g, b] as [number, number, number],
    lum: 0.299 * r + 0.587 * g + 0.114 * b,
  }));

  // Sort by luminance
  withLum.sort((a, b) => a.lum - b.lum);

  // IQR filtering
  const q1Index = Math.floor(withLum.length * 0.25);
  const q3Index = Math.floor(withLum.length * 0.75);
  const q1 = withLum[q1Index].lum;
  const q3 = withLum[q3Index].lum;
  const iqr = q3 - q1;
  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  return withLum
    .filter(({ lum }) => lum >= lowerBound && lum <= upperBound)
    .map(({ pixel }) => pixel);
}

export function extractSkinTone(
  canvas: HTMLCanvasElement,
  landmarks: FaceLandmarks68,
  faceBox: { x: number; y: number; width: number; height: number },
): SkinToneResult {
  const ctx = canvas.getContext('2d')!;
  const regions = getSkinRegions(landmarks, faceBox);

  // Collect all skin pixels from all regions
  let allPixels: [number, number, number][] = [];
  for (const region of regions) {
    allPixels = allPixels.concat(samplePixels(ctx, region));
  }

  // Remove outliers
  const filtered = removeOutliers(allPixels);

  if (filtered.length === 0) {
    throw new Error('피부색을 추출할 수 없습니다');
  }

  // Average RGB
  const sum = filtered.reduce(
    (acc, [r, g, b]) => [acc[0] + r, acc[1] + g, acc[2] + b],
    [0, 0, 0],
  );

  return {
    r: Math.round(sum[0] / filtered.length),
    g: Math.round(sum[1] / filtered.length),
    b: Math.round(sum[2] / filtered.length),
  };
}
