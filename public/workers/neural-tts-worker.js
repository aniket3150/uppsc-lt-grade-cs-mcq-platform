/* eslint-disable no-restricted-globals */
/**
 * Dedicated Background Web Worker for 100% Free In-Browser Human Male Neural AI TTS.
 * Supports BOTH:
 *  - Hindi (Bihar GS): Rohan (hi_IN-rohan-medium), Pratham (hi_IN-pratham-medium), Kokoro Omega/Psi
 *  - English / Hinglish (Computer Science): Ryan (en_US-ryan-medium), Alan (en_GB-alan-medium)
 *
 * Runs ONNX Runtime Web (WASM) + espeak-ng phonemization COMPLETELY OFF THE MAIN UI THREAD
 * (0ms UI freeze!) and applies Studio Humanizer PCM Post-Processing:
 *  1. Exact per-voice phoneme_id_map alignment (for crisp English + Hindi pronunciation)
 *  2. Expressive human VITS cadence tuning (natural pitch/rhythm variation, not flat monotone)
 *  3. DC-offset removal + subtle de-harshing filter (softens synthetic metallic vocoder buzz)
 *  4. Consistent target RMS loudness normalization + smooth soft-clipping limiter (tanh)
 *  5. Raised-cosine fade-in (18ms) & fade-out (36ms) ramps -> ZERO clicks/pops/jerks between sentences!
 */

const KOKORO_BASE = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main';
const PIPER_ROHAN_JSON =
  'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx.json';

const VOICES = {
  // === COMPUTER SCIENCE (ENGLISH + HINGLISH) HUMAN MALE PROFESSOR VOICES ===
  'en_US-ryan-medium': {
    id: 'en_US-ryan-medium',
    engine: 'piper',
    lang: 'en',
    name: 'Ryan (Natural Male CS Professor)',
    sizeMb: 63,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/en_US-ryan-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/en_US-ryan-medium.onnx.json',
    prosody: { noiseScale: 0.667, lengthScale: 1.03, noiseW: 0.8 },
  },
  'en_GB-alan-medium': {
    id: 'en_GB-alan-medium',
    engine: 'piper',
    lang: 'en',
    name: 'Alan (Clear British Male CS Professor)',
    sizeMb: 60,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/en_GB-alan-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/en_GB-alan-medium.onnx.json',
    prosody: { noiseScale: 0.64, lengthScale: 1.04, noiseW: 0.76 },
  },

  // === BIHAR GS (DEVANAGARI HINDI) HUMAN MALE PROFESSOR VOICES ===
  'hi_IN-rohan-medium': {
    id: 'hi_IN-rohan-medium',
    engine: 'piper',
    lang: 'hi',
    name: 'Rohan (Fast Indian Male Hindi)',
    sizeMb: 60,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx',
    configUrl: PIPER_ROHAN_JSON,
    // Expressive natural teacher rhythm instead of flat metronomic default (0.333)
    prosody: { noiseScale: 0.62, lengthScale: 1.03, noiseW: 0.56 },
  },
  'hi_IN-pratham-medium': {
    id: 'hi_IN-pratham-medium',
    engine: 'piper',
    lang: 'hi',
    name: 'Pratham (Professor Male Hindi)',
    sizeMb: 61,
    modelUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx',
    configUrl:
      'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx.json',
    prosody: { noiseScale: 0.62, lengthScale: 1.03, noiseW: 0.56 },
  },
  'kokoro-hm_omega': {
    id: 'kokoro-hm_omega',
    engine: 'kokoro',
    lang: 'hi',
    name: 'Kokoro Omega (Ultra-Human Male)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_omega.bin`,
  },
  'kokoro-hm_psi': {
    id: 'kokoro-hm_psi',
    engine: 'kokoro',
    lang: 'hi',
    name: 'Kokoro Psi (Ultra-Human Warm Male)',
    sizeMb: 92,
    modelUrl: `${KOKORO_BASE}/onnx/model_quantized.onnx`,
    configUrl: `${KOKORO_BASE}/tokenizer.json`,
    voiceBinUrl: `${KOKORO_BASE}/voices/hm_psi.bin`,
  },
};

// Keep v2 cache name so user's already-downloaded Rohan model remains cached offline!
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
        message: 'उच्चारण डेटा (espeak-ng) तैयार हो रहा है...',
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

/**
 * Converts espeak-ng IPA phoneme arrays directly through the active Piper voice's own `phoneme_id_map`
 * so English (en-us/en-gb) AND Hindi (hi) voices always receive 100% exact phoneme IDs.
 */
function mapPhonemesWithConfig(phonemeArrays, phonemeIdMap) {
  if (!phonemeIdMap || !Array.isArray(phonemeArrays) || phonemeArrays.length === 0) return [];
  const bos = phonemeIdMap['^'] || [1];
  const pad = phonemeIdMap['_'] || [0];
  const eos = phonemeIdMap['$'] || [2];
  const ids = [...bos];
  for (let s = 0; s < phonemeArrays.length; s++) {
    const arr = phonemeArrays[s];
    if (s > 0) ids.push(...pad, ...pad);
    for (let i = 0; i < arr.length; i++) {
      const sym = arr[i];
      const mapped = phonemeIdMap[sym];
      if (Array.isArray(mapped) && mapped.length > 0) {
        ids.push(...mapped, ...pad);
      }
    }
  }
  ids.push(...eos);
  return ids;
}

async function runEspeakPhonemizer(text, espeakVoice, piperConfig) {
  const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
  if (!cleanText) return { phonemeIds: [], ipaString: '' };

  const collectedIds = [];
  const collectedIpaParts = [];
  const collectedPhonemeArrays = [];
  let errOutput = '';

  const mod = await self.createPiperPhonemize({
    print: (line) => {
      try {
        const parsed = JSON.parse(line);
        if (Array.isArray(parsed.phonemes) && parsed.phonemes.length > 0) {
          collectedPhonemeArrays.push(parsed.phonemes);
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

  let finalIds = collectedIds;
  if (piperConfig && piperConfig.phoneme_id_map && collectedPhonemeArrays.length > 0) {
    const mapped = mapPhonemesWithConfig(collectedPhonemeArrays, piperConfig.phoneme_id_map);
    if (mapped.length >= 3) {
      finalIds = mapped;
    }
  }

  if (finalIds.length === 0 && !ipaString) {
    throw new Error(errOutput.trim() || `Empty phoneme output for text (${espeakVoice || 'hi'})`);
  }

  return { phonemeIds: finalIds, ipaString };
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
 * Studio Humanizer PCM Mastering + 16-bit WAV Encoder:
 * - DC offset blocker (zero speaker thump!)
 * - Gentle high-frequency de-harshing blend (removes metallic VITS buzz!)
 * - Consistent target RMS loudness + smooth soft-knee saturation (tanh)
 * - Raised-cosine 18ms fade-in & 36ms fade-out (ZERO click/pop/jerk at sentence edges!)
 */
function encodeAndVerifyWavBuffer(pcm, sampleRate) {
  const n = pcm.length;
  let nanCount = 0;
  let rawPeak = 0;
  let rawSumSq = 0;
  let finiteCount = 0;

  for (let i = 0; i < n; i++) {
    const v = pcm[i];
    if (!Number.isFinite(v)) {
      nanCount++;
      continue;
    }
    const a = Math.abs(v);
    if (a > rawPeak) rawPeak = a;
    rawSumSq += v * v;
    finiteCount++;
  }

  const rawRms = finiteCount > 0 ? Math.sqrt(rawSumSq / finiteCount) : 0;
  if (finiteCount === 0 || rawPeak < 0.005 || rawRms < 0.0005) {
    throw new Error(
      `Silent/invalid neural waveform (peak=${rawPeak.toFixed(4)}, rms=${rawRms.toFixed(5)}, nans=${nanCount}, samples=${n})`
    );
  }

  // Trim excess leading/trailing silence before mastering
  const trimThresh = Math.max(0.0035, rawPeak * 0.012);
  let start = 0;
  let end = n - 1;
  while (start < end && (!Number.isFinite(pcm[start]) || Math.abs(pcm[start]) < trimThresh)) start++;
  while (end > start && (!Number.isFinite(pcm[end]) || Math.abs(pcm[end]) < trimThresh)) end--;

  const padStart = Math.max(0, start - Math.floor(sampleRate * 0.02));
  const padEnd = Math.min(n, end + Math.floor(sampleRate * 0.065));
  const slice = padEnd > padStart ? pcm.subarray(padStart, padEnd) : pcm;
  const numSamples = slice.length;

  // Pass 1: DC-offset removal + subtle warm de-harshing (removes metallic VITS edge)
  const mastered = new Float32Array(numSamples);
  let prevX = 0;
  let prevDc = 0;
  let prevLp = 0;
  let sumSq = 0;

  for (let i = 0; i < numSamples; i++) {
    const x = Number.isFinite(slice[i]) ? slice[i] : 0;
    // DC blocker (cut ~18Hz)
    const dcFree = x - prevX + 0.995 * prevDc;
    prevX = x;
    prevDc = dcFree;
    // Subtle 1-pole warmth smoothing blended gently so consonants stay crisp
    const lp = prevLp + 0.62 * (dcFree - prevLp);
    prevLp = lp;
    const warm = 0.86 * dcFree + 0.14 * lp;
    mastered[i] = warm;
    sumSq += warm * warm;
  }

  // Pass 2: Consistent human broadcast RMS leveling (~0.165) with soft tanh limiting
  const rms = Math.sqrt(sumSq / Math.max(1, numSamples));
  const desiredGain = rms > 0.001 ? Math.min(2.6, Math.max(0.65, 0.168 / rms)) : 1.0;
  const tanhNorm = Math.tanh(1.1);

  const fadeInSamples = Math.min(Math.floor(numSamples * 0.15), Math.floor(sampleRate * 0.018));
  const fadeOutSamples = Math.min(Math.floor(numSamples * 0.2), Math.floor(sampleRate * 0.036));

  let finalPeak = 0;
  let finalSumSq = 0;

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
    let s = mastered[i] * desiredGain;
    // Smooth broadcast soft-limiter (zero harsh digital clipping!)
    s = (Math.tanh(s * 1.1) / tanhNorm) * 0.92;

    // Raised-cosine fade-in & fade-out -> zero boundary clicks/jerks
    if (i < fadeInSamples) {
      const t = i / fadeInSamples;
      s *= 0.5 * (1 - Math.cos(Math.PI * t));
    } else if (i >= numSamples - fadeOutSamples) {
      const rem = numSamples - 1 - i;
      const t = rem / fadeOutSamples;
      s *= 0.5 * (1 - Math.cos(Math.PI * t));
    }

    const a = Math.abs(s);
    if (a > finalPeak) finalPeak = a;
    finalSumSq += s * s;

    const clamped = s >= 1 ? 32767 : s <= -1 ? -32768 : (s * 32768) | 0;
    view.setInt16(offset, clamped, true);
    offset += 2;
  }

  const durationSec = +(numSamples / sampleRate).toFixed(2);
  const finalRms = Math.sqrt(finalSumSq / Math.max(1, numSamples));

  return {
    wavBuffer: arrayBuffer,
    stats: {
      durationSec,
      peakAmp: +finalPeak.toFixed(3),
      rmsAmp: +finalRms.toFixed(4),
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
    const { ipaString } = await runEspeakPhonemizer(kokoroReadyText, 'hi', null);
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

  // Piper VITS fast engine (Rohan / Pratham for Hindi · Ryan / Alan for CS English + Hinglish)
  const cfg = state.piperConfig || {};
  const espeakLang = (cfg.espeak && cfg.espeak.voice) || (meta.lang === 'en' ? 'en-us' : 'hi');
  const { phonemeIds } = await runEspeakPhonemizer(text, espeakLang, cfg);
  const bigIds = BigInt64Array.from(phonemeIds.map((id) => BigInt(id)));
  const lenTensor = BigInt64Array.from([BigInt(phonemeIds.length)]);

  const prosody = meta.prosody || {};
  const noiseScale = prosody.noiseScale ?? (cfg.inference && cfg.inference.noise_scale) ?? 0.62;
  const lengthScale = prosody.lengthScale ?? (cfg.inference && cfg.inference.length_scale) ?? 1.02;
  const noiseW = prosody.noiseW ?? (cfg.inference && cfg.inference.noise_w) ?? 0.6;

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
