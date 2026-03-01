import * as faceapi from '@vladmandic/face-api';

let modelsLoaded = false;

export async function loadModels(): Promise<void> {
  if (modelsLoaded) return;
  const modelPath = '/models';
  await Promise.all([
    faceapi.nets.ssdMobilenetv1.loadFromUri(modelPath),
    faceapi.nets.faceLandmark68Net.loadFromUri(modelPath),
  ]);
  modelsLoaded = true;
}

export async function detectFace(canvas: HTMLCanvasElement) {
  const detection = await faceapi
    .detectSingleFace(canvas)
    .withFaceLandmarks();
  return detection ?? null;
}
