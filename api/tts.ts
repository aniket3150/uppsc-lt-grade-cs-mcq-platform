// Vercel Serverless Function: Free-Tier & Studio Human Male Hindi Neural TTS + Private Vercel Blob Cache.
// Uses Web Standard Request/Response handlers matching api/progress.ts (zero extra deps).
// Supports 4 official documented REST APIs (including generous permanent Free Tiers):
// 1. Microsoft Azure AI Speech Free Tier F0 (500,000 chars/month FREE FOREVER! hi-IN-MadhurNeural, Kunal, Rehaan, Arjun)
// 2. Sarvam AI Bulbul v3 (Free trial credits · Native Indian Male Hindi: shubh, aditya, dev, ratan, amit)
// 3. Google Cloud TTS Neural2 (1,000,000 chars/month FREE tier! hi-IN-Neural2-B / hi-IN-Neural2-C Male Hindi)
// 4. OpenAI gpt-4o-mini-tts (Expressive Male professor voices: ash, onyx, echo)

import crypto from 'node:crypto';
import { get, put } from '@vercel/blob';

type TtsProvider = 'azure' | 'sarvam' | 'google' | 'openai';

const DEFAULT_SPEAKERS: Record<TtsProvider, string> = {
  azure: 'hi-IN-MadhurNeural', // #1 Natural Indian Male Hindi Teacher (Azure F0 500k chars/mo FREE!)
  sarvam: 'shubh', // Warm natural Indian Male Hindi voice (Sarvam Bulbul v3)
  google: 'hi-IN-Neural2-B', // Google Cloud Neural2 Male Hindi (1M chars/mo FREE!)
  openai: 'ash', // Expressive warm Male teacher voice (OpenAI gpt-4o-mini-tts)
};

const VALID_AZURE_MALE = new Set([
  'hi-IN-MadhurNeural',
  'hi-IN-KunalNeural',
  'hi-IN-RehaanNeural',
  'hi-IN-ArjunNeural',
  'en-IN-PrabhatNeural',
  'en-IN-AaravNeural',
  'en-IN-RehaanNeural',
]);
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

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function hasBlobToken(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getServerConfiguredProviders(): TtsProvider[] {
  const out: TtsProvider[] = [];
  if (process.env.AZURE_SPEECH_KEY) out.push('azure');
  if (process.env.SARVAM_API_KEY) out.push('sarvam');
  if (process.env.GOOGLE_TTS_API_KEY) out.push('google');
  if (process.env.OPENAI_API_KEY) out.push('openai');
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

async function synthesizeAzure(
  text: string,
  speaker: string,
  rawKey: string,
  explicitRegion?: string
): Promise<{ buffer: Uint8Array; contentType: string }> {
  // Support either "API_KEY" (default region centralindia / AZURE_SPEECH_REGION) or "API_KEY@region"
  let key = rawKey.trim();
  let region = (explicitRegion || process.env.AZURE_SPEECH_REGION || 'centralindia').trim();
  if (key.includes('@')) {
    const parts = key.split('@');
    key = parts[0].trim();
    if (parts[1]?.trim()) region = parts[1].trim();
  }
  const safeRegion = region.replace(/[^a-z0-9-]/gi, '') || 'centralindia';
  const safeVoice = VALID_AZURE_MALE.has(speaker) ? speaker : 'hi-IN-MadhurNeural';
  const voiceLang = safeVoice.startsWith('en-IN-') ? 'en-IN' : 'hi-IN';

  const ssml = `<speak version="1.0" xml:lang="${voiceLang}"><voice xml:lang="${voiceLang}" xml:gender="Male" name="${safeVoice}">${escapeXml(
    text.slice(0, 1400)
  )}</voice></speak>`;

  const resp = await fetch(
    `https://${safeRegion}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml; charset=utf-8',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'BiharGsTeacherPlatform',
      },
      body: ssml,
    }
  );

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Azure Speech TTS error (${resp.status}): ${errText.slice(0, 180)}`);
  }

  const arr = await resp.arrayBuffer();
  return { buffer: new Uint8Array(arr), contentType: 'audio/mpeg' };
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
  const voiceName =
    speaker && (speaker.startsWith('hi-IN-') || speaker.startsWith('en-IN-'))
      ? speaker
      : 'hi-IN-Neural2-B';
  const languageCode = voiceName.startsWith('en-IN-') ? 'en-IN' : 'hi-IN';
  const resp = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text: text.slice(0, 1400) },
        voice: { languageCode, name: voiceName, ssmlGender: 'MALE' },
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
    supportedProviders: ['azure', 'sarvam', 'google', 'openai'],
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
      region?: string;
    };

    const text = String(body.text || '').trim();
    if (!text) return jsonRes({ error: 'Missing text' }, 400);

    const headerKey = String(request.headers.get('x-tts-api-key') || '').trim();
    const serverProviders = getServerConfiguredProviders();
    const provider: TtsProvider =
      body.provider && ['azure', 'sarvam', 'google', 'openai'].includes(body.provider)
        ? body.provider
        : serverProviders[0] || 'azure';

    const speaker = String(body.speaker || DEFAULT_SPEAKERS[provider]).trim();
    const apiKey =
      headerKey ||
      (provider === 'azure'
        ? process.env.AZURE_SPEECH_KEY
        : provider === 'sarvam'
          ? process.env.SARVAM_API_KEY
          : provider === 'google'
            ? process.env.GOOGLE_TTS_API_KEY
            : process.env.OPENAI_API_KEY) ||
      '';

    if (!apiKey) {
      return jsonRes(
        {
          error: `No API key configured for ${provider}. Enter your free-tier key in the Voice panel or set it in Vercel env.`,
          code: 'NO_TTS_KEY',
        },
        400
      );
    }

    const hash = crypto
      .createHash('sha256')
      .update(`${provider}|${speaker}|v3|${text}`)
      .digest('hex')
      .slice(0, 32);
    const cacheKey = `csprep/tts-cache/${provider}-${speaker}-${hash}.mp3`;

    // Fast path: instant replay from private Vercel Blob cache (0 API quota used on replays!)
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
      provider === 'azure'
        ? await synthesizeAzure(text, speaker, apiKey, body.region)
        : provider === 'sarvam'
          ? await synthesizeSarvam(text, speaker, apiKey)
          : provider === 'google'
            ? await synthesizeGoogleCloud(text, speaker, apiKey)
            : await synthesizeOpenAI(text, speaker, apiKey);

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
