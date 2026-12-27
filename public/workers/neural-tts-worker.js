/* eslint-disable no-restricted-globals */
/**
 * Dedicated Background Web Worker for 100% Free In-Browser Human Male Hindi Neural AI TTS.
 * Runs ONNX Runtime Web (WASM) + Hindi espeak-ng phonemization COMPLETELY OFF THE MAIN UI THREAD
 * so scrolling, Pause, Next Line, Voice Settings, and Stop buttons stay 60fps responsive (0ms freeze!).
 *
 * Includes real PCM loudness/NaN integrity verification (durationSec, peakAmp, rmsAmp, nanCount)
 * so silent or corrupted synthesis is NEVER silently played to the user!
 */

const KOKORO_BASE = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main';
const PIPER_ROHAN_JSON =
  'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx.json';

const VOICES = {
  'kokoro-hm_omega': {
    id: 'kokoro-hm_omega',
    engine: 'kokoro',
    name: 'Kokoro Omega (Ultra-Human Male)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_omega.bin`,
  },
  'kokoro-hm_psi': {
    id: 'kokoro-hm_psi',
    engine: 'kokoro',
    name: 'Kokoro Psi (Ultra-Human Warm Male)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_psi.bin`,
  },
  'hi_IN-rohan-medium': {
    id: 'hi_IN-rohan-medium',
    engine: 'piper',
    name: 'Rohan (Fast Male Hindi)',
    sizeMb: 60,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx',
    configUrl: PIPER_ROHAN_JSON,
  },
  'hi_IN-pratham-medium': {
    id: 'hi_IN-pratham-medium',
    engine: 'piper',
    name: 'Pratham (Fast Professor Male)',
    sizeMb: 61,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx.json',
  },
};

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

let runtimesLoaded = false;
let cachedEspeakData = null;
let cachedPiperIdToIpa = null;
let loadedModel = null; // { modelKey, engine, session, piperConfig, kokoroVocab }
const kokoroVoiceStyles = new Map();

let activeGen = 0;
const pendingJobs = [];
let processingQueue = false;

function getVoiceMeta(voiceId) {
  return VOICES[voiceId] || VOICES['hi_IN-rohan-medium'];
}

function postProgress(reqId, progress) {
  self.postMessage({ type: 'progress', reqId, progress });
}

async function openModelCache() {
  if (typeof caches === 'undefined') return null;
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    return null;
  }
}

async function fetchWithCacheAndProgress(url, onProgress) {
  const cache = await openModelCache();
  if (cache) {
    try {
      const hit = await cache.match(url);
      if (hit && hit.ok) {
        const buf = await hit.arrayBuffer();
        if (buf.byteLength > 0) {
          if (onProgress) onProgress(buf.byteLength, buf.byteLength);
          return buf;
        }
      }
    } catch {
      // fall through
    }
  }

  const resp = await fetch(url, { mode: 'cors' });
  if (!resp.ok) {
    throw new Error(`Neural model download failed (${resp.status}) for ${url.split('/').pop()}`);
  }

  const contentLength = Number(resp.headers.get('Content-Length') || 0);
  const reader = resp.body && resp.body.getReader ? resp.body.getReader() : null;

  let buffer;
  if (reader) {
    const chunks = [];
    let loaded = 0;
    let lastReport = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        const now = Date.now();
        if (onProgress && (now - lastReport > 140 || loaded >= contentLength)) {
          lastReport = now;
          onProgress(loaded, contentLength);
        }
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
    if (onProgress) onProgress(buffer.byteLength, buffer.byteLength);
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
      // non-fatal
    }
  }

  return buffer;
}

async function ensureRuntimes(reqId, voiceId, reportProgress) {
  const meta = getVoiceMeta(voiceId);
  if (!runtimesLoaded) {
    if (reportProgress) {
      postProgress(reqId, {
        voiceId,
        stage: 'runtime',
        percent: 4,
        loadedMb: 0,
        totalMb: meta.sizeMb,
        message: 'AI वॉइस इंजन लोड हो रहा है...',
      });
    }
    importScripts(ORT_SCRIPT_URL, PHONEMIZER_SCRIPT_URL);
    if (!self.ort || !self.createPiperPhonemize) {
      throw new Error('Neural TTS runtime scripts could not be loaded in worker');
    }
    self.ort.env.wasm.numThreads = 1;
    self.ort.env.wasm.wasmPaths = ORT_BASE;
    runtimesLoaded = true;
  }

  if (!cachedEspeakData) {
    cachedEspeakData = await fetchWithCacheAndProgress(PHONEMIZER_DATA_URL, (loaded, total) => {
      if (!reportProgress) return;
      const pct = total > 0 ? Math.min(12, 4 + Math.round((loaded / total) * 8)) : 8;
      postProgress(reqId, {
        voiceId,
        stage: 'runtime',
        percent: pct,
        loadedMb: +(loaded / 1048576).toFixed(1),
        totalMb: meta.sizeMb,
        message: 'हिंदी उच्चारण डेटा (espeak-ng) तैयार हो रहा है...',
      });
    });
  }
}

async function ensurePiperIdToIpaMap() {
  if (cachedPiperIdToIpa) return cachedPiperIdToIpa;
  const buf = await fetchWithCacheAndProgress(PIPER_ROHAN_JSON);
  const cfg = JSON.parse(new TextDecoder('utf-8').decode(buf));
  const map = new Map();
  for (const [ipa, ids] of Object.entries(cfg.phoneme_id_map || {})) {
    if (Array.isArray(ids) && ids.length > 0) {
      map.set(ids[0], ipa);
    }
  }
  cachedPiperIdToIpa = map;
  return map;
}

async function ensureKokoroStyle(meta) {
  const existing = kokoroVoiceStyles.get(meta.id);
  if (existing) return existing;
  const buf = await fetchWithCacheAndProgress(meta.voiceBinUrl);
  const floats = new Float32Array(buf);
  kokoroVoiceStyles.set(meta.id, floats);
  return floats;
}

async function ensureModelLoaded(reqId, voiceId, reportProgress) {
  const meta = getVoiceMeta(voiceId);
  const modelKey = meta.engine === 'kokoro' ? 'kokoro' : meta.id;

  if (loadedModel && loadedModel.modelKey === modelKey) {
    if (meta.engine === 'kokoro') await ensureKokoroStyle(meta);
    return loadedModel;
  }

  await ensureRuntimes(reqId, voiceId, reportProgress);

  let piperConfig;
  let kokoroVocab;

  if (meta.engine === 'kokoro') {
    const [tokBuf] = await Promise.all([
      fetchWithCacheAndProgress(meta.configUrl),
      ensurePiperIdToIpaMap(),
      ensureKokoroStyle(meta),
    ]);
    const tokJson = JSON.parse(new TextDecoder('utf-8').decode(tokBuf));
    kokoroVocab = (tokJson.model && tokJson.model.vocab) || {};
  } else {
    const cfgBuf = await fetchWithCacheAndProgress(meta.configUrl);
    piperConfig = JSON.parse(new TextDecoder('utf-8').decode(cfgBuf));
  }

  const modelBuf = await fetchWithCacheAndProgress(meta.modelUrl, (loaded, total) => {
    if (!reportProgress) return;
    const denom = total > 0 ? total : meta.sizeMb * 1048576;
    const pct = Math.min(92, 12 + Math.round((loaded / denom) * 80));
    postProgress(reqId, {
      voiceId,
      stage: 'model',
      percent: pct,
      loadedMb: +(loaded / 1048576).toFixed(1),
      totalMb: +(denom / 1048576).toFixed(0),
      message: `${meta.name} डाउनलोड हो रहा है (${+(loaded / 1048576).toFixed(1)} / ${+(denom / 1048576).toFixed(0)} MB) — केवल पहली बार!`,
    });
  });

  if (reportProgress) {
    postProgress(reqId, {
      voiceId,
      stage: 'init',
      percent: 95,
      loadedMb: meta.sizeMb,
      totalMb: meta.sizeMb,
      message: `${meta.name} AI मॉडल शुरू हो रहा है...`,
    });
  }

  if (loadedModel && loadedModel.session && typeof loadedModel.session.release === 'function') {
    try {
      await loadedModel.session.release();
    } catch {
      // ignore
    }
  }

  const session = await self.ort.InferenceSession.create(new Uint8Array(modelBuf), {
    executionProviders: ['wasm'],
  });

  loadedModel = {
    modelKey,
    engine: meta.engine,
    session,
    piperConfig,
    kokoroVocab,
  };

  if (reportProgress) {
    postProgress(reqId, {
      voiceId,
      stage: 'ready',
      percent: 100,
      loadedMb: meta.sizeMb,
      totalMb: meta.sizeMb,
      message: `${meta.name} तैयार है!`,
    });
  }

  return loadedModel;
}

async function runHindiEspeakPhonemizer(text, espeakVoice) {
  const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
  if (!cleanText) return { phonemeIds: [], ipaString: '' };

  const collectedIds = [];
  const collectedIpaParts = [];
  let errOutput = '';

  const mod = await self.createPiperPhonemize({
    print: (line) => {
      try {
        const parsed = JSON.parse(line);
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
    printErr: (line) => {
      errOutput += `${line}\n`;
    },
    locateFile: (file) => {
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
    const chars = [];
    for (const id of collectedIds) {
      if (id === 0 || id === 1 || id === 2) continue;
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

function ipaToKokoroTokens(rawIpa, vocab) {
  const ps = rawIpa
    .replace(/[\u0361\u035C\u032A\u0329^-]/g, '')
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
    .replace(/ɦ/g, 'h')
    .replace(/g/g, 'ɡ')
    .replace(/ɭ/g, 'l')
    .replace(/ɱ/g, 'm')
    .replace(/ˑ/g, 'ː')
    .replace(/ⱱ/g, 'ʋ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const tokens = [];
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
 * Encodes Float32 PCM audio (-1..1) into a crisp 16-bit mono WAV ArrayBuffer,
 * normalizes gain gently if quiet, detects NaN/silent waveforms, and returns audio telemetry!
 */
function encodeAndVerifyWavBuffer(pcm, sampleRate) {
  let peak = 0;
  let sumSq = 0;
  let nanCount = 0;
  let finiteCount = 0;

  for (let i = 0; i < pcm.length; i++) {
    const v = pcm[i];
    if (!Number.isFinite(v)) {
      nanCount++;
      continue;
    }
    const a = Math.abs(v);
    if (a > peak) peak = a;
    sumSq += v * v;
    finiteCount++;
  }

  const rms = finiteCount > 0 ? Math.sqrt(sumSq / finiteCount) : 0;
  if (finiteCount === 0 || peak < 0.005 || rms < 0.0005) {
    throw new Error(
      `Silent/invalid neural waveform (peak=${peak.toFixed(4)}, rms=${rms.toFixed(5)}, nans=${nanCount}, samples=${pcm.length})`
    );
  }

  // Gentle loudness normalization so speaker output is clear and crisp (~0.88 peak max)
  const gain = peak < 0.45 ? Math.min(3.0, 0.85 / peak) : peak > 0.98 ? 0.95 / peak : 1.0;

  const threshold = 0.004 / gain;
  let start = 0;
  let end = pcm.length - 1;
  while (start < end && (!Number.isFinite(pcm[start]) || Math.abs(pcm[start]) < threshold)) start++;
  while (end > start && (!Number.isFinite(pcm[end]) || Math.abs(pcm[end]) < threshold)) end--;

  const padStart = Math.max(0, start - Math.floor(sampleRate * 0.03));
  const padEnd = Math.min(pcm.length, end + Math.floor(sampleRate * 0.09));
  const slice = padEnd > padStart ? pcm.subarray(padStart, padEnd) : pcm;

  const numSamples = slice.length;
  const durationSec = +(numSamples / sampleRate).toFixed(2);
  const headerSize = 44;
  const arrayBuffer = new ArrayBuffer(headerSize + numSamples * 2);
  const view = new DataView(arrayBuffer);

  view.setUint32(0, 0x46464952, true); // RIFF
  view.setUint32(4, arrayBuffer.byteLength - 8, true);
  view.setUint32(8, 0x45564157, true); // WAVE
  view.setUint32(12, 0x20746d66, true); // fmt
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(36, 0x61746164, true); // data
  view.setUint32(40, numSamples * 2, true);

  let offset = headerSize;
  for (let i = 0; i < numSamples; i++) {
    const raw = slice[i];
    const sample = Number.isFinite(raw) ? raw * gain : 0;
    const clamped = sample >= 1 ? 32767 : sample <= -1 ? -32768 : (sample * 32768) | 0;
    view.setInt16(offset, clamped, true);
    offset += 2;
  }

  return {
    wavBuffer: arrayBuffer,
    stats: {
      durationSec,
      peakAmp: +(peak * gain).toFixed(3),
      rmsAmp: +(rms * gain).toFixed(4),
      nanCount,
      sampleRate,
    },
  };
}

async function synthesizeJob(job) {
  const t0 = Date.now();
  const { reqId, text, voiceId, reportProgress } = job;
  const meta = getVoiceMeta(voiceId);
  const state = await ensureModelLoaded(reqId, voiceId, reportProgress);
  const ort = self.ort;

  if (job.gen < activeGen) {
    throw new Error('CANCELLED');
  }

  if (state.engine === 'kokoro') {
    const kokoroReadyText = String(text || '').replace(/।/g, '.').replace(/\s+/g, ' ').trim();
    const { ipaString } = await runHindiEspeakPhonemizer(kokoroReadyText, 'hi');
    const coreTokens = ipaToKokoroTokens(ipaString, state.kokoroVocab || {});
    if (coreTokens.length === 0) {
      throw new Error('Could not tokenize Hindi IPA for Kokoro');
    }

    const paddedIds = [0, ...coreTokens, 0];
    const bigIds = BigInt64Array.from(paddedIds.map((id) => BigInt(id)));
    const styleIdx = Math.min(Math.max(coreTokens.length, 0), 509);
    const voiceStyleTable = await ensureKokoroStyle(meta);
    const styleOffset = styleIdx * KOKORO_STYLE_DIM;
    const styleVec = voiceStyleTable.slice(styleOffset, styleOffset + KOKORO_STYLE_DIM);

    const feeds = {
      input_ids: new ort.Tensor('int64', bigIds, [1, paddedIds.length]),
      style: new ort.Tensor('float32', styleVec, [1, KOKORO_STYLE_DIM]),
      speed: new ort.Tensor('float32', new Float32Array([1.0]), [1]),
    };

    const result = await state.session.run(feeds);
    const out = result.waveform || Object.values(result)[0];
    if (!out || !out.data || out.data.length === 0) {
      throw new Error('Kokoro returned empty audio waveform');
    }
    const encoded = encodeAndVerifyWavBuffer(out.data, KOKORO_SAMPLE_RATE);
    encoded.stats.synthMs = Date.now() - t0;
    encoded.stats.engine = 'kokoro';
    return encoded;
  }

  // Piper VITS fast engine (Rohan / Pratham)
  const cfg = state.piperConfig || {};
  const { phonemeIds } = await runHindiEspeakPhonemizer(text, (cfg.espeak && cfg.espeak.voice) || 'hi');
  const bigIds = BigInt64Array.from(phonemeIds.map((id) => BigInt(id)));
  const lenTensor = BigInt64Array.from([BigInt(phonemeIds.length)]);

  const noiseScale = (cfg.inference && cfg.inference.noise_scale) ?? 0.55;
  const lengthScale = (cfg.inference && cfg.inference.length_scale) ?? 0.98;
  const noiseW = (cfg.inference && cfg.inference.noise_w) ?? 0.35;

  const feeds = {
    input: new ort.Tensor('int64', bigIds, [1, phonemeIds.length]),
    input_lengths: new ort.Tensor('int64', lenTensor, [1]),
    scales: new ort.Tensor('float32', new Float32Array([noiseScale, lengthScale, noiseW]), [3]),
  };

  if ((cfg.num_speakers ?? 1) > 1 && cfg.speaker_id_map && Object.keys(cfg.speaker_id_map).length > 0) {
    feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
  }

  const result = await state.session.run(feeds);
  const out = result.output || Object.values(result)[0];
  if (!out || !out.data || out.data.length === 0) {
    throw new Error('Piper returned empty audio waveform');
  }
  const sampleRate = (cfg.audio && cfg.audio.sample_rate) || 22050;
  const encoded = encodeAndVerifyWavBuffer(out.data, sampleRate);
  encoded.stats.synthMs = Date.now() - t0;
  encoded.stats.engine = 'piper';
  return encoded;
}

async function drainQueue() {
  if (processingQueue) return;
  processingQueue = true;
  while (pendingJobs.length > 0) {
    const job = pendingJobs.shift();
    if (!job) continue;

    if (job.type === 'warmup') {
      try {
        await ensureModelLoaded(job.reqId, job.voiceId, true);
        self.postMessage({ type: 'warmup_result', reqId: job.reqId, voiceId: job.voiceId });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        self.postMessage({ type: 'error', reqId: job.reqId, error: msg, cancelled: false });
      }
      continue;
    }

    if (job.gen < activeGen) {
      self.postMessage({ type: 'error', reqId: job.reqId, error: 'CANCELLED', cancelled: true });
      continue;
    }
    try {
      const { wavBuffer, stats } = await synthesizeJob(job);
      self.postMessage({ type: 'result', reqId: job.reqId, wavBuffer, stats }, [wavBuffer]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      self.postMessage({
        type: 'error',
        reqId: job.reqId,
        error: msg,
        cancelled: msg === 'CANCELLED',
      });
    }
  }
  processingQueue = false;
}

self.onmessage = async (event) => {
  const msg = event.data || {};

  if (msg.type === 'cancel') {
    activeGen = Math.max(activeGen, Number(msg.gen || 0));
    for (let i = pendingJobs.length - 1; i >= 0; i--) {
      const j = pendingJobs[i];
      if (j.type === 'synthesize' && j.gen < activeGen) {
        const dropped = pendingJobs.splice(i, 1)[0];
        self.postMessage({ type: 'error', reqId: dropped.reqId, error: 'CANCELLED', cancelled: true });
      }
    }
    return;
  }

  if (msg.type === 'is_cached') {
    const meta = getVoiceMeta(msg.voiceId);
    const cache = await openModelCache();
    let cached = false;
    if (cache) {
      try {
        const hit = await cache.match(meta.modelUrl);
        cached = Boolean(hit && hit.ok);
      } catch {
        cached = false;
      }
    }
    self.postMessage({ type: 'is_cached_result', reqId: msg.reqId, cached });
    return;
  }

  if (msg.type === 'clear_cache') {
    loadedModel = null;
    cachedEspeakData = null;
    cachedPiperIdToIpa = null;
    kokoroVoiceStyles.clear();
    if (typeof caches !== 'undefined') {
      try {
        await caches.delete(CACHE_NAME);
        await caches.delete('csprep-neural-hindi-tts-v1');
      } catch {
        // ignore
      }
    }
    self.postMessage({ type: 'clear_cache_result', reqId: msg.reqId });
    return;
  }

  if (msg.type === 'warmup') {
    pendingJobs.push(msg);
    drainQueue();
    return;
  }

  if (msg.type === 'synthesize') {
    if (msg.priority) {
      pendingJobs.unshift(msg);
    } else {
      pendingJobs.push(msg);
    }
    drainQueue();
  }
};
