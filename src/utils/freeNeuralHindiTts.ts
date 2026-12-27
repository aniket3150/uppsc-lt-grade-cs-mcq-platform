/**
 * Main-thread client for the Dedicated Background Web Worker (/workers/neural-tts-worker.js).
 * Runs Kokoro-82M (24 kHz Ultra-Human Male Hindi) & Piper VITS (Fast Male Hindi)
 * 100% OFF THE MAIN UI THREAD -> ZERO UI freeze, instant 60fps buttons, permanent offline cache!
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
}

export const FREE_NEURAL_MALE_VOICES: FreeNeuralVoiceMeta[] = [
  {
    id: 'kokoro-hm_omega',
    engine: 'kokoro',
    name: 'Kokoro Omega (Ultra-Human Male)',
    label: 'Kokoro Omega ★ (Ultra-Human Deep Male Hindi · 24kHz Free AI)',
    sizeMb: 92,
  },
  {
    id: 'kokoro-hm_psi',
    engine: 'kokoro',
    name: 'Kokoro Psi (Ultra-Human Warm Male)',
    label: 'Kokoro Psi (Ultra-Human Warm Male Hindi · 24kHz Free AI)',
    sizeMb: 92,
  },
  {
    id: 'hi_IN-rohan-medium',
    engine: 'piper',
    name: 'Rohan (Fast Male Hindi)',
    label: 'Rohan (Fast Indian Male Hindi · 60MB Lightweight Offline AI)',
    sizeMb: 60,
  },
  {
    id: 'hi_IN-pratham-medium',
    engine: 'piper',
    name: 'Pratham (Fast Professor Male)',
    label: 'Pratham (Fast Professor Male Hindi · 61MB Lightweight Offline AI)',
    sizeMb: 61,
  },
];

export interface NeuralDownloadProgress {
  voiceId: FreeNeuralVoiceId;
  stage: 'runtime' | 'model' | 'init' | 'ready';
  percent: number;
  loadedMb: number;
  totalMb: number;
  message: string;
}

export interface NeuralAudioStats {
  durationSec: number;
  peakAmp: number;
  rmsAmp: number;
  nanCount: number;
  sampleRate: number;
  synthMs: number;
  engine: 'kokoro' | 'piper';
}

export interface NeuralSynthResult {
  blob: Blob;
  stats: NeuralAudioStats;
}

interface PendingReq {
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
  onProgress?: (p: NeuralDownloadProgress) => void;
}

let workerInstance: Worker | null = null;
let nextReqId = 1;
const pendingMap = new Map<number, PendingReq>();
const readyVoicesSet = new Set<FreeNeuralVoiceId>();
const warmupInflight = new Map<FreeNeuralVoiceId, Promise<void>>();

function getWorker(): Worker {
  if (typeof window === 'undefined' || typeof Worker === 'undefined') {
    throw new Error('Web Workers are not supported in this browser.');
  }
  if (!workerInstance) {
    workerInstance = new Worker('/workers/neural-tts-worker.js');
    workerInstance.onmessage = (event: MessageEvent) => {
      const msg = event.data || {};
      const req = typeof msg.reqId === 'number' ? pendingMap.get(msg.reqId) : undefined;
      if (!req) return;

      if (msg.type === 'progress') {
        req.onProgress?.(msg.progress as NeuralDownloadProgress);
        return;
      }

      pendingMap.delete(msg.reqId);

      if (msg.type === 'result' && msg.wavBuffer) {
        req.resolve({
          blob: new Blob([msg.wavBuffer as ArrayBuffer], { type: 'audio/wav' }),
          stats: (msg.stats || {}) as NeuralAudioStats,
        });
      } else if (msg.type === 'warmup_result') {
        if (msg.voiceId) readyVoicesSet.add(msg.voiceId as FreeNeuralVoiceId);
        req.resolve(undefined);
      } else if (msg.type === 'is_cached_result') {
        req.resolve(Boolean(msg.cached));
      } else if (msg.type === 'clear_cache_result') {
        readyVoicesSet.clear();
        warmupInflight.clear();
        req.resolve(undefined);
      } else if (msg.type === 'error') {
        const err = new Error(String(msg.error || 'Neural TTS worker failed'));
        (err as Error & { cancelled?: boolean }).cancelled = Boolean(msg.cancelled);
        req.reject(err);
      }
    };

    workerInstance.onerror = (ev) => {
      const err = new Error(ev.message || 'Neural TTS worker crashed');
      for (const [, req] of pendingMap) {
        req.reject(err);
      }
      pendingMap.clear();
      readyVoicesSet.clear();
      warmupInflight.clear();
      workerInstance = null;
    };
  }
  return workerInstance;
}

export function isNeuralVoiceLoadedInMemory(voiceId: FreeNeuralVoiceId): boolean {
  return readyVoicesSet.has(voiceId);
}

export function cancelPendingNeuralWork(minGen: number): void {
  if (!workerInstance) return;
  try {
    workerInstance.postMessage({ type: 'cancel', gen: minGen });
  } catch {
    // ignore
  }
}

export function warmupNeuralVoice(
  voiceId: FreeNeuralVoiceId,
  onProgress?: (p: NeuralDownloadProgress) => void
): Promise<void> {
  if (readyVoicesSet.has(voiceId)) return Promise.resolve();
  const existing = warmupInflight.get(voiceId);
  if (existing) return existing;

  const worker = getWorker();
  const reqId = nextReqId++;
  const promise = new Promise<void>((resolve, reject) => {
    pendingMap.set(reqId, {
      resolve: () => {
        readyVoicesSet.add(voiceId);
        resolve();
      },
      reject,
      onProgress,
    });
    worker.postMessage({ type: 'warmup', reqId, voiceId });
  }).finally(() => {
    warmupInflight.delete(voiceId);
  });

  warmupInflight.set(voiceId, promise);
  return promise;
}

export async function isNeuralVoiceCached(voiceId: FreeNeuralVoiceId): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    const worker = getWorker();
    const reqId = nextReqId++;
    return await new Promise<boolean>((resolve, reject) => {
      pendingMap.set(reqId, {
        resolve: (v) => resolve(Boolean(v)),
        reject,
      });
      worker.postMessage({ type: 'is_cached', reqId, voiceId });
    });
  } catch {
    return false;
  }
}

export async function clearNeuralVoiceCache(): Promise<void> {
  if (typeof window === 'undefined') return;
  readyVoicesSet.clear();
  warmupInflight.clear();
  try {
    const worker = getWorker();
    const reqId = nextReqId++;
    await new Promise<void>((resolve, reject) => {
      pendingMap.set(reqId, {
        resolve: () => resolve(),
        reject,
      });
      worker.postMessage({ type: 'clear_cache', reqId });
    });
  } catch {
    if ('caches' in window) {
      await window.caches.delete('csprep-neural-hindi-tts-v2').catch(() => undefined);
    }
  }
}

export function synthesizeFreeNeuralHindiWav(
  text: string,
  voiceId: FreeNeuralVoiceId,
  options?: {
    gen?: number;
    priority?: boolean;
    onProgress?: (p: NeuralDownloadProgress) => void;
  }
): Promise<NeuralSynthResult> {
  const worker = getWorker();
  const reqId = nextReqId++;
  return new Promise<NeuralSynthResult>((resolve, reject) => {
    pendingMap.set(reqId, {
      resolve: (v) => {
        readyVoicesSet.add(voiceId);
        resolve(v as NeuralSynthResult);
      },
      reject,
      onProgress: options?.onProgress,
    });
    worker.postMessage({
      type: 'synthesize',
      reqId,
      gen: options?.gen ?? 0,
      priority: Boolean(options?.priority),
      reportProgress: Boolean(options?.onProgress),
      text,
      voiceId,
    });
  });
}
