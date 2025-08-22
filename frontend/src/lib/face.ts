import * as faceapi from 'face-api.js';


let modelsLoaded = false;


export async function loadFaceModels() {
if (modelsLoaded) return;
const MODEL_URL = '/models';
await Promise.all([
faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
]);
modelsLoaded = true;
}


export async function getDescriptor(el: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement) {
const det = await faceapi
.detectSingleFace(el, new faceapi.TinyFaceDetectorOptions())
.withFaceLandmarks()
.withFaceDescriptor();
return det?.descriptor || null;
}


export function l2(a: Float32Array, b: Float32Array) {
let sum = 0;
for (let i = 0; i < a.length; i++) {
const d = a[i] - b[i];
sum += d * d;
}
return Math.sqrt(sum);
}


export async function compareFaces(refImg: HTMLImageElement, probeEl: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement) {
const refDesc = await getDescriptor(refImg);
if (!refDesc) return { ok: false, distance: 10 };
const probeDesc = await getDescriptor(probeEl);
if (!probeDesc) return { ok: false, distance: 10 };
const dist = l2(refDesc, probeDesc);
// Typical threshold ~0.5–0.6
return { ok: dist < 0.55, distance: dist };
}