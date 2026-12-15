/**
 * Llamadas a OpenAI a través del backend propio.
 *
 * La app NUNCA debe llevar la API key de OpenAI: todo lo que empieza con
 * EXPO_PUBLIC_ queda dentro del paquete de la app y cualquiera puede extraerlo.
 * El backend (backend/src/controllers/proxyController.ts) tiene la key en
 * OPENAI_API_KEY y expone /api/transcribe y /api/tts.
 */

import { BACKEND_URL, BACKEND_TIMEOUT } from '../constants/backend';

/** Lee un archivo local (uri de la grabación) y lo devuelve en base64, sin el prefijo data:. */
async function fileUriToBase64(uri: string): Promise<string> {
  const fileResponse = await fetch(uri);
  const blob = await fileResponse.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1] ?? '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), BACKEND_TIMEOUT);
  try {
    const response = await fetch(`${BACKEND_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Backend ${path} error: ${response.status}`);
    }
    return (await response.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Transcribe una grabación con Whisper (vía backend).
 * Devuelve el texto (puede ser cadena vacía si no se entendió nada).
 */
export async function transcribeAudio(uri: string, language: string = 'en'): Promise<string> {
  const audioBase64 = await fileUriToBase64(uri);
  const data = await postJson<{ text?: string }>('/api/transcribe', { audioBase64, language });
  return data.text ?? '';
}

/**
 * Convierte texto en voz (vía backend). Devuelve el mp3 en base64.
 */
export async function textToSpeech(
  text: string,
  options: { voice?: string; speed?: number } = {}
): Promise<string> {
  const { voice = 'nova', speed = 0.95 } = options;
  const data = await postJson<{ audioBase64?: string }>('/api/tts', { text, voice, speed });
  if (!data.audioBase64) {
    throw new Error('Backend /api/tts returned no audio');
  }
  return data.audioBase64;
}
