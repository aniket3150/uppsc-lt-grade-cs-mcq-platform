/**
 * 100% Free, Open-Source, In-Browser Human Male Hindi Neural AI TTS Engine
 *
 * Uses official MIT/CC open-source Indian Male Hindi Piper VITS neural voices
 * (hi_IN-rohan-medium & hi_IN-pratham-medium from rhasspy/piper-voices on HuggingFace),
 * executed directly in the user's browser via ONNX Runtime Web (WASM single-threaded —
 * works on Desktop Chrome, Android Chrome, iOS Safari, Edge & Firefox with ZERO COOP/COEP
 * headers, ZERO API keys, ZERO billing, and offline permanent browser Cache Storage!).
 */

export type FreeNeuralVoiceId = 'hi_IN-rohan-medium' | 'hi_IN-pratham-medium';

export interface FreeNeuralVoiceMeta {
  id: FreeNeuralVoiceId;
  name: string;
  label: string;
  sizeMb: number;
  modelUrl: string;
  configUrl: string;
}

export const FREE_NEURAL_MALE_VOICES: FreeNeuralVoiceMeta[] = [
  {
    id: 'hi_IN-rohan-medium',
    name: 'Rohan (Male Hindi)',
    label: 'Rohan ★ (Natural Warm Indian Male · Free Offline AI)',
    sizeMb: 60,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx.json',
  },
  {
    id: 'hi_IN-pratham-medium',
    name: 'Pratham (Male Hindi)',
    label: 'Pratham (Clear Professor Male Hindi · Free Offline AI)',
    sizeMb: 61,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx.json',
  },
];

const CACHE_NAME = 'csprep-neural-hindi-tts-v1';
const ORT_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/';
const ORT_SCRIPT_URL = `${ORT_BASE}ort.wasm.min.js`;
const PHONEMIZER_BASE =
  'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const PHONEMIZER_SCRIPT_URL = `${PHONEMIZER_BASE}.js`;
const PHONEMIZER_WASM_URL = `${PHONEMIZER_BASE}.wasm`;
const PHONEMIZER_DATA_URL = `${PHONEMIZER_BASE}.data`;

export interface NeuralDownloadProgress {
  voiceId: FreeNeuralVoiceId;
  stage: 'runtime' | 'model' | 'init' | 'ready';
  percent: number; // 0..100
  loadedMb: number;
  totalMb: number;
  message: string;
}

interface PiperModelConfig {
  audio?: { sample_rate?: number };
  espeak?: { voice?: string };
  inference?: { noise_scale?: number; length_scale?: number; noise_w?: number };
  num_speakers?: number;
  speaker_id_map?: Record<string, number>;
  phoneme_id_map?: Record<string, number[]>;
}

interface OrtRuntime {
  env: {
    wasm: {
      numThreads: number;
      wasmPaths: string;
      proxy?: boolean;
    };
  };
  Tensor: new (
    type: 'int64' | 'float32',
    data: BigInt64Array | Float32Array,
    dims: number[]
  ) => unknown;
  InferenceSession: {
    create: (
      buffer: ArrayBuffer | Uint8Array,
      options?: { executionProviders?: string[] }
    ) => Promise<{
      run: (feeds: Record<string, unknown>) => Promise<{
        output: { data: Float32Array };
      }>;
    }>;
  };
}

interface PiperPhonemizeInstance {
  callMain: (args: string[]) => void;
}

type PiperPhonemizeFactory = (opts: {
  print?: (line: string) => void;
  printErr?: (line: string) => void;
  locateFile?: (path: string) => string;
  getPreloadedPackage?: (name: string, size: number) => ArrayBuffer | null;
}) => Promise<PiperPhonemizeInstance>;

declare global {
  interface Window {
    ort?: OrtRuntime;
    createPiperPhonemize?: PiperPhonemizeFactory;
  }
}

interface LoadedVoiceState {
  voiceId: FreeNeuralVoiceId;
  config: PiperModelConfig;
  session: {
    run: (feeds: Record<string, unknown>) => Promise<{
      output: { data: Float32Array };
    }>;
  };
}

// Singleton runtime caches (never reloaded across sentences!)
const loadedScripts = new Map<string, Promise<void>>();
let cachedEspeakData: ArrayBuffer | null = null;
let loadedVoice: LoadedVoiceState | null = null;
let loadingVoicePromise: Promise<LoadedVoiceState> | null = null;
let loadingVoiceId: FreeNeuralVoiceId | null = null;

// Serialized synthesis queue so ONNX WASM never executes two sentences concurrently
let synthQueue: Promise<unknown> = Promise.resolve();

function getVoiceMeta(voiceId: FreeNeuralVoiceId): FreeNeuralVoiceMeta {
  return FREE_NEURAL_MALE_VOICES.find((v) => v.id === voiceId) || FREE_NEURAL_MALE_VOICES[0];
}

function loadExternalScript(src: string): Promise<void> {
  const existing = loadedScripts.get(src);
  if (existing) return existing;

  const p = new Promise<void>((resolve, reject) => {
    const existingTag = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existingTag && existingTag.dataset.loaded === '1') {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => {
      script.dataset.loaded = '1';
      resolve();
    };
    script.onerror = () => {
      loadedScripts.delete(src);
      reject(new Error(`Failed to load neural runtime script: ${src}`));
    };
    document.head.appendChild(script);
  });

  loadedScripts.set(src, p);
  return p;
}

async function openModelCache(): Promise<Cache | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    return await window.caches.open(CACHE_NAME);
  } catch {
    return null;
  }
}

async function fetchWithCacheAndProgress(
  url: string,
  onProgress?: (loadedBytes: number, totalBytes: number) => void
): Promise<ArrayBuffer> {
  const cache = await openModelCache();
  if (cache) {
    try {
      const hit = await cache.match(url);
      if (hit && hit.ok) {
        const buf = await hit.arrayBuffer();
        if (buf.byteLength > 0) {
          onProgress?.(buf.byteLength, buf.byteLength);
          return buf;
        }
      }
    } catch {
      // Fall through to network fetch
    }
  }

  const resp = await fetch(url, { mode: 'cors' });
  if (!resp.ok) {
    throw new Error(`Neural model download failed (${resp.status}) for ${url.split('/').pop()}`);
  }

  const contentLength = Number(resp.headers.get('Content-Length') || 0);
  const reader = resp.body?.getReader();

  let buffer: ArrayBuffer;
  if (reader) {
    const chunks: Uint8Array[] = [];
    let loaded = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        onProgress?.(loaded, contentLength);
      }
    }
    const merged = new Uint8Array(loaded);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    buffer = merged.buffer;
  } else {
    buffer = await resp.arrayBuffer();
    onProgress?.(buffer.byteLength, buffer.byteLength);
  }

  if (cache) {
    try {
      await cache.put(
        url,
        new Response(buffer.slice(0), {
          status: 200,
          headers: { 'Content-Type': resp.headers.get('Content-Type') || 'application/octet-stream' },
        })
      );
    } catch {
      // Non-fatal: storage quota tight on mobile, continue from RAM
    }
  }

  return buffer;
}

export async function isNeuralVoiceCached(voiceId: FreeNeuralVoiceId): Promise<boolean> {
  const meta = getVoiceMeta(voiceId);
  const cache = await openModelCache();
  if (!cache) return false;
  try {
    const hit = await cache.match(meta.modelUrl);
    return Boolean(hit && hit.ok);
  } catch {
    return false;
  }
}

export async function clearNeuralVoiceCache(): Promise<void> {
  loadedVoice = null;
  loadingVoicePromise = null;
  loadingVoiceId = null;
  cachedEspeakData = null;
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      await window.caches.delete(CACHE_NAME);
    } catch {
      // ignore
    }
  }
}

async function ensureRuntimesLoaded(
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<{ ort: OrtRuntime; createPhonemize: PiperPhonemizeFactory; espeakData: ArrayBuffer }> {
  onProgress?.({
    voiceId,
    stage: 'runtime',
    percent: 4,
    loadedMb: 0,
    totalMb: getVoiceMeta(voiceId).sizeMb,
    message: 'AI वॉइस इंजन लोड हो रहा है...',
  });

  await Promise.all([
    window.ort ? Promise.resolve() : loadExternalScript(ORT_SCRIPT_URL),
    window.createPiperPhonemize ? Promise.resolve() : loadExternalScript(PHONEMIZER_SCRIPT_URL),
  ]);

  const ort = window.ort;
  const createPhonemize = window.createPiperPhonemize;
  if (!ort || !createPhonemize) {
    throw new Error('Neural TTS runtime scripts could not be initialized.');
  }

  // Single-threaded WASM works cleanly across ALL browsers without COOP/COEP headers!
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = ORT_BASE;

  if (!cachedEspeakData) {
    cachedEspeakData = await fetchWithCacheAndProgress(PHONEMIZER_DATA_URL, (loaded, total) => {
      const pct = total > 0 ? Math.min(12, 4 + Math.round((loaded / total) * 8)) : 8;
      onProgress?.({
        voiceId,
        stage: 'runtime',
        percent: pct,
        loadedMb: +(loaded / 1048576).toFixed(1),
        totalMb: getVoiceMeta(voiceId).sizeMb,
        message: 'हिंदी उच्चारण डेटा (espeak-ng) तैयार हो रहा है...',
      });
    });
  }

  return { ort, createPhonemize, espeakData: cachedEspeakData };
}

export async function ensureNeuralVoiceReady(
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<LoadedVoiceState> {
  if (loadedVoice && loadedVoice.voiceId === voiceId) {
    onProgress?.({
      voiceId,
      stage: 'ready',
      percent: 100,
      loadedMb: getVoiceMeta(voiceId).sizeMb,
      totalMb: getVoiceMeta(voiceId).sizeMb,
      message: 'असली पुरुष AI आवाज़ तैयार है!',
    });
    return loadedVoice;
  }

  if (loadingVoicePromise && loadingVoiceId === voiceId) {
    return loadingVoicePromise;
  }

  const meta = getVoiceMeta(voiceId);
  loadingVoiceId = voiceId;

  loadingVoicePromise = (async () => {
    const { ort } = await ensureRuntimesLoaded(voiceId, onProgress);

    const configBuf = await fetchWithCacheAndProgress(meta.configUrl);
    const config = JSON.parse(new TextDecoder('utf-8').decode(configBuf)) as PiperModelConfig;

    const modelBuf = await fetchWithCacheAndProgress(meta.modelUrl, (loaded, total) => {
      const denom = total > 0 ? total : meta.sizeMb * 1048576;
      const pct = Math.min(92, 12 + Math.round((loaded / denom) * 80));
      onProgress?.({
        voiceId,
        stage: 'model',
        percent: pct,
        loadedMb: +(loaded / 1048576).toFixed(1),
        totalMb: +(denom / 1048576).toFixed(0),
        message: `${meta.name} डाउनलोड हो रहा है (${+(loaded / 1048576).toFixed(1)} / ${+(denom / 1048576).toFixed(0)} MB) — केवल पहली बार!`,
      });
    });

    onProgress?.({
      voiceId,
      stage: 'init',
      percent: 95,
      loadedMb: meta.sizeMb,
      totalMb: meta.sizeMb,
      message: `${meta.name} AI मॉडल शुरू हो रहा है...`,
    });

    const session = await ort.InferenceSession.create(new Uint8Array(modelBuf), {
      executionProviders: ['wasm'],
    });

    const ready: LoadedVoiceState = { voiceId, config, session };
    loadedVoice = ready;

    onProgress?.({
      voiceId,
      stage: 'ready',
      percent: 100,
      loadedMb: meta.sizeMb,
      totalMb: meta.sizeMb,
      message: `${meta.name} तैयार है!`,
    });

    return ready;
  })().finally(() => {
    if (loadingVoiceId === voiceId) {
      loadingVoicePromise = null;
      loadingVoiceId = null;
    }
  });

  return loadingVoicePromise;
}

async function phonemizeHindiText(text: string, espeakVoice: string): Promise<number[]> {
  const createPhonemize = window.createPiperPhonemize;
  if (!createPhonemize || !cachedEspeakData) {
    throw new Error('Phonemizer runtime not initialized');
  }

  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText) return [];

  const collected: number[] = [];
  let errOutput = '';

  const mod = await createPhonemize({
    print: (line: string) => {
      try {
        const parsed = JSON.parse(line) as { phoneme_ids?: number[] };
        if (Array.isArray(parsed.phoneme_ids) && parsed.phoneme_ids.length > 0) {
          if (collected.length === 0) {
            collected.push(...parsed.phoneme_ids);
          } else {
            // Merge subsequent sentences cleanly with a subtle short pause token (0)
            const body = parsed.phoneme_ids.filter((id, idx) => !(idx === 0 && id === 1));
            collected.push(0, ...body);
          }
        }
      } catch {
        // ignore non-JSON diagnostic lines
      }
    },
    printErr: (line: string) => {
      errOutput += `${line}\n`;
    },
    locateFile: (file: string) => {
      if (file.endsWith('.wasm')) return PHONEMIZER_WASM_URL;
      if (file.endsWith('.data')) return PHONEMIZER_DATA_URL;
      return file;
    },
    getPreloadedPackage: () => cachedEspeakData,
  });

  mod.callMain([
    '-l',
    espeakVoice || 'hi',
    '--input',
    JSON.stringify([{ text: cleanText }]),
    '--espeak_data',
    '/espeak-ng-data',
  ]);

  if (collected.length === 0) {
    throw new Error(errOutput.trim() || 'Empty phoneme output for Hindi text');
  }

  return collected;
}

/**
 * Encodes Float32 PCM audio (-1..1) into a crisp 16-bit mono WAV Blob,
 * trimming excess trailing silence (>120ms) so consecutive lines flow with zero gap!
 */
function encodeTrimmedWav(pcm: Float32Array, sampleRate: number): Blob {
  // Trim excessive leading/trailing near-silence while keeping natural 85ms breath cushion
  const threshold = 0.004;
  let start = 0;
  let end = pcm.length - 1;
  while (start < end && Math.abs(pcm[start]) < threshold) start++;
  while (end > start && Math.abs(pcm[end]) < threshold) end--;

  const padStart = Math.max(0, start - Math.floor(sampleRate * 0.03));
  const padEnd = Math.min(pcm.length, end + Math.floor(sampleRate * 0.09));
  const slice = padEnd > padStart ? pcm.subarray(padStart, padEnd) : pcm;

  const numSamples = slice.length;
  const headerSize = 44;
  const arrayBuffer = new ArrayBuffer(headerSize + numSamples * 2);
  const view = new DataView(arrayBuffer);

  // RIFF WAVE header
  view.setUint32(0, 0x46464952, true); // "RIFF"
  view.setUint32(4, arrayBuffer.byteLength - 8, true);
  view.setUint32(8, 0x45564157, true); // "WAVE"
  view.setUint32(12, 0x20746d66, true); // "fmt "
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(36, 0x61746164, true); // "data"
  view.setUint32(40, numSamples * 2, true);

  let offset = headerSize;
  for (let i = 0; i < numSamples; i++) {
    const sample = slice[i];
    const clamped = sample >= 1 ? 32767 : sample <= -1 ? -32768 : (sample * 32768) | 0;
    view.setInt16(offset, clamped, true);
    offset += 2;
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

/**
 * Synthesizes natural Indian Male Hindi speech locally in the browser (100% Free).
 * Serialized internally so lookahead prefetches never contend on the ONNX WASM session.
 */
export function synthesizeFreeNeuralHindiWav(
  text: string,
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<Blob> {
  const runTask = async (): Promise<Blob> => {
    const state = await ensureNeuralVoiceReady(voiceId, onProgress);
    const ort = window.ort;
    if (!ort) throw new Error('ONNX runtime unavailable');

    const phonemeIds = await phonemizeHindiText(text, state.config.espeak?.voice || 'hi');
    const bigIds = BigInt64Array.from(phonemeIds.map((id) => BigInt(id)));
    const lenTensor = BigInt64Array.from([BigInt(phonemeIds.length)]);

    const noiseScale = state.config.inference?.noise_scale ?? 0.5;
    // Slight natural conversational cadence (0.98 = crisp teacher pace, user controls live playbackRate!)
    const lengthScale = state.config.inference?.length_scale ?? 1.0;
    const noiseW = state.config.inference?.noise_w ?? 0.333;

    const feeds: Record<string, unknown> = {
      input: new ort.Tensor('int64', bigIds, [1, phonemeIds.length]),
      input_lengths: new ort.Tensor('int64', lenTensor, [1]),
      scales: new ort.Tensor('float32', new Float32Array([noiseScale, lengthScale, noiseW]), [3]),
    };

    if (
      (state.config.num_speakers ?? 1) > 1 &&
      state.config.speaker_id_map &&
      Object.keys(state.config.speaker_id_map).length > 0
    ) {
      feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
    }

    const result = await state.session.run(feeds);
    const pcm = result.output.data;
    const sampleRate = state.config.audio?.sample_rate ?? 22050;
    return encodeTrimmedWav(pcm, sampleRate);
  };

  const chained = synthQueue.then(runTask, runTask);
  synthQueue = chained.catch(() => undefined);
  return chained;
}
