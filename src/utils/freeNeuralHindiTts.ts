/**
 * 100% Free, Open-Source, In-Browser Ultra-Human Male Hindi Neural AI TTS Engine
 *
 * Supports 2 open-source neural architectures directly in the browser (ZERO API keys,
 * ZERO billing, ZERO COOP/COEP headers, permanent offline Browser Cache Storage):
 *
 * 1. Kokoro-82M (Apache 2.0, 24 kHz Studio-Quality Ultra-Human Male Hindi):
 *    - kokoro-hm_omega ★ (Deep, natural Indian Male Professor Hindi)
 *    - kokoro-hm_psi     (Warm, expressive Indian Male Narrator Hindi)
 *    Uses official onnx-community/Kokoro-82M-v1.0-ONNX + Hindi espeak-ng WASM + Misaki IPA mapping!
 *
 * 2. Piper VITS (MIT/CC, 22.05 kHz Fast & Lightweight Male Hindi for older/budget phones):
 *    - hi_IN-rohan-medium   (Natural Warm Indian Male Hindi · 60 MB)
 *    - hi_IN-pratham-medium (Clear Professor Male Hindi · 61 MB)
 */

export type FreeNeuralVoiceId =
  | 'kokoro-hm_omega'
  | 'kokoro-hm_psi'
  | 'hi_IN-rohan-medium'
  | 'hi_IN-pratham-medium';

export interface FreeNeuralVoiceMeta {
  id: FreeNeuralVoiceId;
  engine: 'kokoro' | 'piper';
  name: string;
  label: string;
  sizeMb: number;
  modelUrl: string;
  configUrl: string;
  voiceBinUrl?: string;
}

const KOKORO_BASE = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main';
const PIPER_ROHAN_JSON =
  'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx.json';

export const FREE_NEURAL_MALE_VOICES: FreeNeuralVoiceMeta[] = [
  {
    id: 'kokoro-hm_omega',
    engine: 'kokoro',
    name: 'Kokoro Omega (Ultra-Human Male)',
    label: 'Kokoro Omega ★ (Ultra-Human Deep Male Hindi · 24kHz Free AI)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_omega.bin`,
  },
  {
    id: 'kokoro-hm_psi',
    engine: 'kokoro',
    name: 'Kokoro Psi (Ultra-Human Warm Male)',
    label: 'Kokoro Psi (Ultra-Human Warm Male Hindi · 24kHz Free AI)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_psi.bin`,
  },
  {
    id: 'hi_IN-rohan-medium',
    engine: 'piper',
    name: 'Rohan (Fast Male Hindi)',
    label: 'Rohan (Fast Indian Male Hindi · 60MB Lightweight Offline AI)',
    sizeMb: 60,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx',
    configUrl: PIPER_ROHAN_JSON,
  },
  {
    id: 'hi_IN-pratham-medium',
    engine: 'piper',
    name: 'Pratham (Fast Professor Male)',
    label: 'Pratham (Fast Professor Male Hindi · 61MB Lightweight Offline AI)',
    sizeMb: 61,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx.json',
  },
];

const CACHE_NAME = 'csprep-neural-hindi-tts-v2';
const ORT_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.20.1/';
const ORT_SCRIPT_URL = `${ORT_BASE}ort.wasm.min.js`;
const PHONEMIZER_BASE =
  'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const PHONEMIZER_SCRIPT_URL = `${PHONEMIZER_BASE}.js`;
const PHONEMIZER_WASM_URL = `${PHONEMIZER_BASE}.wasm`;
const PHONEMIZER_DATA_URL = `${PHONEMIZER_BASE}.data`;

const KOKORO_STYLE_DIM = 256;
const KOKORO_SAMPLE_RATE = 24000;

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

interface KokoroTokenizerConfig {
  model?: { vocab?: Record<string, number> };
}

interface OrtSession {
  run: (feeds: Record<string, unknown>) => Promise<Record<string, { data: Float32Array }>>;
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
    ) => Promise<OrtSession>;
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

interface LoadedModelState {
  modelKey: string; // 'kokoro' or piper voiceId
  engine: 'kokoro' | 'piper';
  session: OrtSession;
  piperConfig?: PiperModelConfig;
  kokoroVocab?: Record<string, number>;
}

// Singleton runtime caches (never reloaded across sentences!)
const loadedScripts = new Map<string, Promise<void>>();
let cachedEspeakData: ArrayBuffer | null = null;
let cachedPiperIdToIpa: Map<number, string> | null = null;
let loadedModel: LoadedModelState | null = null;
let loadingModelPromise: Promise<LoadedModelState> | null = null;
let loadingModelKey: string | null = null;
const kokoroVoiceStyles = new Map<string, Float32Array>();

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
  loadedModel = null;
  loadingModelPromise = null;
  loadingModelKey = null;
  cachedEspeakData = null;
  cachedPiperIdToIpa = null;
  kokoroVoiceStyles.clear();
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      await window.caches.delete(CACHE_NAME);
      await window.caches.delete('csprep-neural-hindi-tts-v1');
    } catch {
      // ignore
    }
  }
}

async function ensureRuntimesLoaded(
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<{ ort: OrtRuntime; createPhonemize: PiperPhonemizeFactory; espeakData: ArrayBuffer }> {
  const meta = getVoiceMeta(voiceId);
  onProgress?.({
    voiceId,
    stage: 'runtime',
    percent: 4,
    loadedMb: 0,
    totalMb: meta.sizeMb,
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
        totalMb: meta.sizeMb,
        message: 'हिंदी उच्चारण डेटा (espeak-ng) तैयार हो रहा है...',
      });
    });
  }

  return { ort, createPhonemize, espeakData: cachedEspeakData };
}

async function ensurePiperIdToIpaMap(): Promise<Map<number, string>> {
  if (cachedPiperIdToIpa) return cachedPiperIdToIpa;
  const buf = await fetchWithCacheAndProgress(PIPER_ROHAN_JSON);
  const cfg = JSON.parse(new TextDecoder('utf-8').decode(buf)) as PiperModelConfig;
  const map = new Map<number, string>();
  for (const [ipa, ids] of Object.entries(cfg.phoneme_id_map || {})) {
    if (Array.isArray(ids) && ids.length > 0) {
      map.set(ids[0], ipa);
    }
  }
  cachedPiperIdToIpa = map;
  return map;
}

async function ensureKokoroStyle(meta: FreeNeuralVoiceMeta): Promise<Float32Array> {
  const existing = kokoroVoiceStyles.get(meta.id);
  if (existing) return existing;
  if (!meta.voiceBinUrl) throw new Error('Missing Kokoro voice vector URL');
  const buf = await fetchWithCacheAndProgress(meta.voiceBinUrl);
  const floats = new Float32Array(buf);
  kokoroVoiceStyles.set(meta.id, floats);
  return floats;
}

export async function ensureNeuralVoiceReady(
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<LoadedModelState> {
  const meta = getVoiceMeta(voiceId);
  const modelKey = meta.engine === 'kokoro' ? 'kokoro' : meta.id;

  if (loadedModel && loadedModel.modelKey === modelKey) {
    if (meta.engine === 'kokoro') {
      await ensureKokoroStyle(meta);
    }
    onProgress?.({
      voiceId,
      stage: 'ready',
      percent: 100,
      loadedMb: meta.sizeMb,
      totalMb: meta.sizeMb,
      message: `${meta.name} तैयार है!`,
    });
    return loadedModel;
  }

  if (loadingModelPromise && loadingModelKey === modelKey) {
    const m = await loadingModelPromise;
    if (meta.engine === 'kokoro') await ensureKokoroStyle(meta);
    return m;
  }

  loadingModelKey = modelKey;
  loadingModelPromise = (async () => {
    const { ort } = await ensureRuntimesLoaded(voiceId, onProgress);

    let piperConfig: PiperModelConfig | undefined;
    let kokoroVocab: Record<string, number> | undefined;

    if (meta.engine === 'kokoro') {
      const [tokBuf] = await Promise.all([
        fetchWithCacheAndProgress(meta.configUrl),
        ensurePiperIdToIpaMap(),
        ensureKokoroStyle(meta),
      ]);
      const tokJson = JSON.parse(new TextDecoder('utf-8').decode(tokBuf)) as KokoroTokenizerConfig;
      kokoroVocab = tokJson.model?.vocab || {};
    } else {
      const cfgBuf = await fetchWithCacheAndProgress(meta.configUrl);
      piperConfig = JSON.parse(new TextDecoder('utf-8').decode(cfgBuf)) as PiperModelConfig;
    }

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

    const ready: LoadedModelState = {
      modelKey,
      engine: meta.engine,
      session,
      piperConfig,
      kokoroVocab,
    };
    loadedModel = ready;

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
    if (loadingModelKey === modelKey) {
      loadingModelPromise = null;
      loadingModelKey = null;
    }
  });

  return loadingModelPromise;
}

async function runHindiEspeakPhonemizer(
  text: string,
  espeakVoice = 'hi'
): Promise<{ phonemeIds: number[]; ipaString: string }> {
  const createPhonemize = window.createPiperPhonemize;
  if (!createPhonemize || !cachedEspeakData) {
    throw new Error('Phonemizer runtime not initialized');
  }

  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText) return { phonemeIds: [], ipaString: '' };

  const collectedIds: number[] = [];
  const collectedIpaParts: string[] = [];
  let errOutput = '';

  const mod = await createPhonemize({
    print: (line: string) => {
      try {
        const parsed = JSON.parse(line) as { phoneme_ids?: number[]; phonemes?: string[] };
        if (Array.isArray(parsed.phonemes) && parsed.phonemes.length > 0) {
          collectedIpaParts.push(parsed.phonemes.join(''));
        }
        if (Array.isArray(parsed.phoneme_ids) && parsed.phoneme_ids.length > 0) {
          if (collectedIds.length === 0) {
            collectedIds.push(...parsed.phoneme_ids);
          } else {
            const body = parsed.phoneme_ids.filter((id, idx) => !(idx === 0 && id === 1));
            collectedIds.push(0, ...body);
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

  let ipaString = collectedIpaParts.join(' ');
  if (!ipaString && collectedIds.length > 0 && cachedPiperIdToIpa) {
    // 100% lossless reverse bijection from Piper phoneme_ids -> exact espeak-ng IPA string
    const chars: string[] = [];
    for (const id of collectedIds) {
      if (id === 0 || id === 1 || id === 2) continue; // skip pad '_', BOS '^', EOS '$'
      const ch = cachedPiperIdToIpa.get(id);
      if (ch) chars.push(ch);
    }
    ipaString = chars.join('');
  }

  if (collectedIds.length === 0 && !ipaString) {
    throw new Error(errOutput.trim() || 'Empty phoneme output for Hindi text');
  }

  return { phonemeIds: collectedIds, ipaString };
}

/**
 * Maps raw espeak-ng Hindi IPA into Kokoro-82M's exact Misaki EspeakG2P token sequence
 * (prevents out-of-vocab drops and trailing artifacts).
 */
function ipaToKokoroTokens(rawIpa: string, vocab: Record<string, number>): number[] {
  let ps = rawIpa
    .replace(/[\u0361\u035C\u032A\u0329^-]/g, '') // strip tie bars & dental combining marks
    .replace(/aɪ/g, 'I')
    .replace(/aʊ/g, 'W')
    .replace(/dʒ/g, 'ʤ')
    .replace(/dz/g, 'ʣ')
    .replace(/eɪ/g, 'A')
    .replace(/oʊ/g, 'O')
    .replace(/əʊ/g, 'Q')
    .replace(/ss/g, 'S')
    .replace(/tʃ/g, 'ʧ')
    .replace(/ts/g, 'ʦ')
    .replace(/ɔɪ/g, 'Y')
    .replace(/ɦ/g, 'h') // Hindi voiced glottal fricative -> Kokoro 'h'
    .replace(/g/g, 'ɡ') // ASCII 'g' -> IPA 'ɡ' (U+0261)
    .replace(/\s{2,}/g, ' ')
    .trim();

  const tokens: number[] = [];
  for (const ch of ps) {
    const id = vocab[ch];
    if (typeof id === 'number') {
      tokens.push(id);
      if (tokens.length >= 508) break;
    }
  }
  return tokens;
}

/**
 * Encodes Float32 PCM audio (-1..1) into a crisp 16-bit mono WAV Blob,
 * trimming excess leading/trailing silence so consecutive lines flow with 0ms stutter!
 */
function encodeTrimmedWav(pcm: Float32Array, sampleRate: number): Blob {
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

  view.setUint32(0, 0x46464952, true); // "RIFF"
  view.setUint32(4, arrayBuffer.byteLength - 8, true);
  view.setUint32(8, 0x45564157, true); // "WAVE"
  view.setUint32(12, 0x20746d66, true); // "fmt "
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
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
    const meta = getVoiceMeta(voiceId);
    const state = await ensureNeuralVoiceReady(voiceId, onProgress);
    const ort = window.ort;
    if (!ort) throw new Error('ONNX runtime unavailable');

    if (state.engine === 'kokoro') {
      // Replace Devanagari danda '।' with '.' so Kokoro emits crisp sentence cadence with zero trailing artifact
      const kokoroReadyText = text.replace(/।/g, '.').replace(/\s+/g, ' ').trim();
      const { ipaString } = await runHindiEspeakPhonemizer(kokoroReadyText, 'hi');
      const vocab = state.kokoroVocab || {};
      const coreTokens = ipaToKokoroTokens(ipaString, vocab);
      if (coreTokens.length === 0) {
        throw new Error('Could not tokenize Hindi IPA for Kokoro');
      }

      const paddedIds = [0, ...coreTokens, 0];
      const bigIds = BigInt64Array.from(paddedIds.map((id) => BigInt(id)));
      const styleIdx = Math.min(Math.max(coreTokens.length, 0), 509);
      const voiceStyleTable = await ensureKokoroStyle(meta);
      const styleOffset = styleIdx * KOKORO_STYLE_DIM;
      const styleVec = voiceStyleTable.slice(styleOffset, styleOffset + KOKORO_STYLE_DIM);

      const feeds: Record<string, unknown> = {
        input_ids: new ort.Tensor('int64', bigIds, [1, paddedIds.length]),
        style: new ort.Tensor('float32', styleVec, [1, KOKORO_STYLE_DIM]),
        speed: new ort.Tensor('float32', new Float32Array([1.0]), [1]),
      };

      const result = await state.session.run(feeds);
      const pcm = result.waveform?.data || Object.values(result)[0]?.data;
      if (!pcm || pcm.length === 0) {
        throw new Error('Kokoro returned empty audio waveform');
      }
      return encodeTrimmedWav(pcm, KOKORO_SAMPLE_RATE);
    }

    // Piper VITS fast engine (Rohan / Pratham)
    const cfg = state.piperConfig || {};
    const { phonemeIds } = await runHindiEspeakPhonemizer(text, cfg.espeak?.voice || 'hi');
    const bigIds = BigInt64Array.from(phonemeIds.map((id) => BigInt(id)));
    const lenTensor = BigInt64Array.from([BigInt(phonemeIds.length)]);

    const noiseScale = cfg.inference?.noise_scale ?? 0.55;
    const lengthScale = cfg.inference?.length_scale ?? 0.98;
    const noiseW = cfg.inference?.noise_w ?? 0.35;

    const feeds: Record<string, unknown> = {
      input: new ort.Tensor('int64', bigIds, [1, phonemeIds.length]),
      input_lengths: new ort.Tensor('int64', lenTensor, [1]),
      scales: new ort.Tensor('float32', new Float32Array([noiseScale, lengthScale, noiseW]), [3]),
    };

    if (
      (cfg.num_speakers ?? 1) > 1 &&
      cfg.speaker_id_map &&
      Object.keys(cfg.speaker_id_map).length > 0
    ) {
      feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
    }

    const result = await state.session.run(feeds);
    const pcm = result.output?.data || Object.values(result)[0]?.data;
    if (!pcm || pcm.length === 0) {
      throw new Error('Piper returned empty audio waveform');
    }
    const sampleRate = cfg.audio?.sample_rate ?? 22050;
    return encodeTrimmedWav(pcm, sampleRate);
  };

  const chained = synthQueue.then(runTask, runTask);
  synthQueue = chained.catch(() => undefined);
  return chained;
}
