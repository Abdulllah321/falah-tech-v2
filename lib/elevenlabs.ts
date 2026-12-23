import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

export const DEFAULT_VOICE_ID = "JBFqnCBsd6RMkjVDRZzb"; // George — warm, authoritative studio narration
export const DEFAULT_MODEL_ID = "eleven_multilingual_v2";

let clientInstance: ElevenLabsClient | null = null;

export function getElevenLabsClient(): ElevenLabsClient {
  if (!process.env.ELEVENLABS_API_KEY) {
    throw new Error("ELEVENLABS_API_KEY is not configured on the server.");
  }
  if (!clientInstance) {
    clientInstance = new ElevenLabsClient({
      apiKey: process.env.ELEVENLABS_API_KEY,
    });
  }
  return clientInstance;
}
