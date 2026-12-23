import { NextResponse } from "next/server";
import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  getElevenLabsClient,
} from "@/lib/elevenlabs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      text?: string;
      voiceId?: string;
      modelId?: string;
    };

    const text = body.text?.trim();
    if (!text) {
      return NextResponse.json(
        { error: "Text is required for speech synthesis." },
        { status: 400 },
      );
    }

    if (text.length > 2500) {
      return NextResponse.json(
        { error: "Text exceeds maximum length of 2,500 characters." },
        { status: 400 },
      );
    }

    const client = getElevenLabsClient();
    const audioStream = await client.textToSpeech.convert(
      body.voiceId || DEFAULT_VOICE_ID,
      {
        text,
        modelId: body.modelId || DEFAULT_MODEL_ID,
        outputFormat: "mp3_44100_128",
      },
    );

    const audioBuffer = await new Response(audioStream).arrayBuffer();

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to synthesize speech.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
