// Vercel Serverless Function: Studio Human Male Hindi Neural TTS + Private Vercel Blob Cache.
// Uses Web Standard Request/Response handlers matching api/progress.ts (zero extra deps).
// Supports official REST APIs:
// 1. Sarvam AI Bulbul v3 (hi-IN Indian Male voices: shubh, aditya, dev, ratan, amit, arvind, amol)
// 2. OpenAI gpt-4o-mini-tts (Expressive Male professor voices: ash, onyx, echo)
// 3. Google Cloud TTS Neural2 (hi-IN-Neural2-B / hi-IN-Neural2-C Male Hindi)

import crypto from 'node:crypto';
import { get, put } from '@vercel/blob';

type TtsProvider = 'sarvam' | 'openai' | 'google';

const DEFAULT_SPEAKERS: Record<TtsProvider, string> = {
  sarvam: 'shubh', // Warm natural Indian Male Hindi voice (Sarvam Bulbul v3)
  openai: 'ash', // Expressive warm Male teacher voice (OpenAI gpt-4o-mini-tts)
  google: 'hi-IN-Neural2-B', // Google Cloud Neural2 Male Hindi
};

const VALID_SARVAM_MALE = new Set(['shubh', 'aditya', 'dev', 'ratan', 'amit', 'arvind', 'amol']);
const VALID_OPENAI_MALE = new Set(['ash', 'onyx', 'echo', 'ballad', 'verse']);

function jsonRes(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function hasBlobToken(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getServerConfiguredProviders(): TtsProvider[] {
  const out: TtsProvider[] = [];
  if (process.env.SARVAM_API_KEY) out.push('sarvam');
  if (process.env.OPENAI_API_KEY) out.push('openai');
  if (process.env.GOOGLE_TTS_API_KEY) out.push('google');
  return out;
}

async function readCachedBlobAudio(
  cacheKey: string
): Promise<{ buffer: Uint8Array; contentType: string } | null> {
  if (!hasBlobToken()) return null;
  try {
    const result = await get(cacheKey, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const arr = await new Response(result.stream).arrayBuffer();
    const contentType = cacheKey.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
    return { buffer: new Uint8Array(arr), contentType };
  } catch {
    return null;
  }
}

async function writeCachedBlobAudio(
  cacheKey: string,
  buffer: Uint8Array,
  contentType: string
): Promise<void> {
  if (!hasBlobToken()) return;
  try {
    await put(cacheKey, Buffer.from(buffer), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType,
    });
  } catch {
    // Non-fatal: still return generated audio to client
  }
}

async function synthesizeSarvam(
  text: string,
  speaker: string,
  apiKey: string
): Promise<{ buffer: Uint8Array; contentType: string }> {
  const safeSpeaker = VALID_SARVAM_MALE.has(speaker) ? speaker : 'shubh';
  const resp = await fetch('https://api.sarvam.ai/text-to-speech', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-subscription-key': apiKey,
    },
    body: JSON.stringify({
      text: text.slice(0, 1400),
      language_code: 'hi-IN',
      speaker: safeSpeaker,
      model: 'bulbul:v3',
      pace: 1.0,
      speech_sample_rate: 22050,
      output_audio_codec: 'mp3',
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Sarvam TTS error (${resp.status}): ${errText.slice(0, 180)}`);
  }

  const json = (await resp.json()) as { audios?: string[] };
  const b64 = json?.audios?.[0];
  if (!b64) throw new Error('Sarvam TTS returned empty audio');
  return { buffer: new Uint8Array(Buffer.from(b64, 'base64')), contentType: 'audio/mpeg' };
}

async function synthesizeOpenAI(
  text: string,
  speaker: string,
  apiKey: string
): Promise<{ buffer: Uint8Array; contentType: string }> {
  const safeVoice = VALID_OPENAI_MALE.has(speaker) ? speaker : 'ash';
  const resp = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini-tts',
      voice: safeVoice,
      input: text.slice(0, 1400),
      instructions:
        'Speak in a warm, natural, engaging Indian male professor voice teaching Bihar competitive exam students in clear Hindi. Flow smoothly without sounding robotic or pausing unnaturally.',
      response_format: 'mp3',
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`OpenAI TTS error (${resp.status}): ${errText.slice(0, 180)}`);
  }

  const arr = await resp.arrayBuffer();
  return { buffer: new Uint8Array(arr), contentType: 'audio/mpeg' };
}

async function synthesizeGoogleCloud(
  text: string,
  speaker: string,
  apiKey: string
): Promise<{ buffer: Uint8Array; contentType: string }> {
  const voiceName = speaker && speaker.startsWith('hi-IN-') ? speaker : 'hi-IN-Neural2-B';
  const resp = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text: text.slice(0, 1400) },
        voice: { languageCode: 'hi-IN', name: voiceName, ssmlGender: 'MALE' },
        audioConfig: { audioEncoding: 'MP3', speakingRate: 1.0, pitch: -0.5 },
      }),
    }
  );

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Google Cloud TTS error (${resp.status}): ${errText.slice(0, 180)}`);
  }

  const json = (await resp.json()) as { audioContent?: string };
  if (!json?.audioContent) throw new Error('Google Cloud TTS returned empty audio');
  return {
    buffer: new Uint8Array(Buffer.from(json.audioContent, 'base64')),
    contentType: 'audio/mpeg',
  };
}

export async function GET(): Promise<Response> {
  const providers = getServerConfiguredProviders();
  return jsonRes({
    serverConfigured: providers.length > 0,
    availableProviders: providers,
    blobCacheEnabled: hasBlobToken(),
    defaultSpeakers: DEFAULT_SPEAKERS,
  });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      text?: string;
      provider?: TtsProvider;
      speaker?: string;
    };

    const text = String(body.text || '').trim();
    if (!text) return jsonRes({ error: 'Missing text' }, 400);

    const headerKey = String(request.headers.get('x-tts-api-key') || '').trim();
    const serverProviders = getServerConfiguredProviders();
    const provider: TtsProvider =
      body.provider && ['sarvam', 'openai', 'google'].includes(body.provider)
        ? body.provider
        : serverProviders[0] || 'sarvam';

    const speaker = String(body.speaker || DEFAULT_SPEAKERS[provider]).trim();
    const apiKey =
      headerKey ||
      (provider === 'sarvam'
        ? process.env.SARVAM_API_KEY
        : provider === 'openai'
          ? process.env.OPENAI_API_KEY
          : process.env.GOOGLE_TTS_API_KEY) ||
      '';

    if (!apiKey) {
      return jsonRes(
        {
          error: `No API key configured for ${provider}. Add ${provider.toUpperCase()}_API_KEY in Vercel env or enter your personal key in the Voice panel.`,
          code: 'NO_TTS_KEY',
        },
        400
      );
    }

    const hash = crypto
      .createHash('sha256')
      .update(`${provider}|${speaker}|v2|${text}`)
      .digest('hex')
      .slice(0, 32);
    const cacheKey = `csprep/tts-cache/${provider}-${speaker}-${hash}.mp3`;

    // Fast path: instant replay from private Vercel Blob cache (0 API cost on replays!)
    const cached = await readCachedBlobAudio(cacheKey);
    if (cached) {
      return new Response(Buffer.from(cached.buffer), {
        status: 200,
        headers: {
          'Content-Type': cached.contentType,
          'Cache-Control': 'no-store',
          'X-TTS-Cache': 'HIT',
        },
      });
    }

    const generated =
      provider === 'sarvam'
        ? await synthesizeSarvam(text, speaker, apiKey)
        : provider === 'openai'
          ? await synthesizeOpenAI(text, speaker, apiKey)
          : await synthesizeGoogleCloud(text, speaker, apiKey);

    await writeCachedBlobAudio(cacheKey, generated.buffer, generated.contentType);

    return new Response(Buffer.from(generated.buffer), {
      status: 200,
      headers: {
        'Content-Type': generated.contentType,
        'Cache-Control': 'no-store',
        'X-TTS-Cache': 'MISS',
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'TTS synthesis failed';
    return jsonRes({ error: msg }, 502);
  }
}
