import { NextResponse } from "next/server";
import { createHash } from "node:crypto";

export const runtime = "nodejs";
export const maxDuration = 300;

const BUCKET = "persian-audio";
const MAX_TEXT_LENGTH = 28000;
const CHUNK_SIZE = 3800;

function splitText(text: string) {
  const sentences = text.match(/[^.!؟?]+[.!؟?]*\s*/g) || [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const part = sentence.trim();
    if (!part) continue;
    if (current.length + part.length + 1 > CHUNK_SIZE && current) {
      chunks.push(current);
      current = "";
    }
    if (part.length > CHUNK_SIZE) {
      for (let i = 0; i < part.length; i += CHUNK_SIZE) chunks.push(part.slice(i, i + CHUNK_SIZE));
    } else {
      current += (current ? " " : "") + part;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function translateToPersian(text: string, apiKey: string) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: process.env.OPENAI_TRANSLATION_MODEL || "gpt-4o-mini",
      temperature: 0.15,
      messages: [
        { role: "system", content: "متن ورودی را به فارسی معیار، روان و دقیق ترجمه کن. ساختار و معنای کامل را حفظ کن؛ خلاصه نکن و چیزی اضافه نکن. اصطلاحات تخصصی هتلداری، گردشگری، مدیریت درآمد و هوش مصنوعی را درست ترجمه کن و در اولین کاربرد، معادل انگلیسی را داخل پرانتز نگه دار. اعداد، نام اشخاص، نام برندها و ارجاعات را تغییر نده. فقط متن ترجمه‌شده را برگردان؛ بدون مقدمه و توضیح." },
        { role: "user", content: text }
      ]
    }),
    signal: AbortSignal.timeout(60000),
    cache: "no-store"
  });
  const result = await response.json().catch(() => ({}));
  const translated = result?.choices?.[0]?.message?.content;
  if (!response.ok || typeof translated !== "string" || !translated.trim()) {
    throw new Error(result?.error?.message || "سرویس ترجمه پاسخ معتبری نداد.");
  }
  return translated.trim();
}

async function synthesize(text: string, apiKey: string, voiceId: string) {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "xi-api-key": apiKey, Accept: "audio/mpeg" },
    body: JSON.stringify({
      text,
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.52, similarity_boost: 0.78, style: 0.18, use_speaker_boost: true }
    }),
    signal: AbortSignal.timeout(90000),
    cache: "no-store"
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail.slice(0, 500) || "سرویس تولید صدای فارسی پاسخ نداد.");
  }
  return Buffer.from(await response.arrayBuffer());
}

async function ensureBucket(url: string, key: string) {
  const response = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true, file_size_limit: 52428800, allowed_mime_types: ["audio/mpeg", "application/json"] })
  });
  if (!response.ok && response.status !== 409) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail.slice(0, 300) || "ساخت فضای ذخیره‌سازی صوت انجام نشد.");
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return NextResponse.json({ error: "درخواست از مبدأ مجاز ارسال نشده است." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "مبدأ درخواست معتبر نیست." }, { status: 403 });
    }
  }
  let body: { text?: unknown; path?: unknown; title?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }

  const text = typeof body.text === "string" ? body.text.replace(/\s+/g, " ").trim() : "";
  const path = typeof body.path === "string" ? body.path.slice(0, 300) : "/";
  if (text.length < 80) return NextResponse.json({ error: "متن صفحه برای ترجمه کافی نیست." }, { status: 400 });
  if (text.length > MAX_TEXT_LENGTH) return NextResponse.json({ error: "متن این صفحه بیش از حد طولانی است. لطفاً از نسخه مقاله یا بخش‌های کوتاه‌تر استفاده کنید." }, { status: 413 });

  const openAiKey = process.env.OPENAI_API_KEY;
  const elevenLabsKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const missing = [
    !openAiKey && "OPENAI_API_KEY",
    !elevenLabsKey && "ELEVENLABS_API_KEY",
    !voiceId && "ELEVENLABS_VOICE_ID",
    !supabaseUrl && "NEXT_PUBLIC_SUPABASE_URL",
    !serviceKey && "SUPABASE_SERVICE_ROLE_KEY"
  ].filter(Boolean);
  if (missing.length) {
    return NextResponse.json({ error: "سرویس صوت هنوز کامل پیکربندی نشده است. متغیرهای سرور لازم: " + missing.join("، ") }, { status: 503 });
  }

  const normalized = text.normalize("NFC");
  const digest = createHash("sha256").update(path + "\n" + normalized).digest("hex");
  const objectPath = `${digest}.mp3`;
  const baseUrl = supabaseUrl!.replace(/\/$/, "");
  const publicUrl = `${baseUrl}/storage/v1/object/public/${BUCKET}/${objectPath}`;

  try {
    await ensureBucket(baseUrl, serviceKey!);
    const cachedAudio = await fetch(publicUrl, { cache: "no-store" });
    if (cachedAudio.ok) {
      let translation = "";
      const cachedText = await fetch(`${baseUrl}/storage/v1/object/public/${BUCKET}/${digest}.json`, { cache: "no-store" });
      if (cachedText.ok) {
        const payload = await cachedText.json().catch(() => ({}));
        translation = typeof payload.translation === "string" ? payload.translation : "";
      }
      return NextResponse.json({ audioUrl: publicUrl, translation, cached: true });
    }

    const translatedParts: string[] = [];
    for (const part of splitText(normalized)) translatedParts.push(await translateToPersian(part, openAiKey!));
    const translation = translatedParts.join("\n\n");
    const audioParts: Buffer[] = [];
    for (const part of splitText(translation)) audioParts.push(await synthesize(part, elevenLabsKey!, voiceId!));
    const audio = Buffer.concat(audioParts);

    const upload = await fetch(`${baseUrl}/storage/v1/object/${BUCKET}/${objectPath}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey!, "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable", "x-upsert": "true" },
      body: new Uint8Array(audio)
    });
    if (!upload.ok) {
      const detail = await upload.text().catch(() => "");
      throw new Error(detail.slice(0, 400) || "ذخیره فایل صوتی انجام نشد.");
    }

    await fetch(`${baseUrl}/storage/v1/object/${BUCKET}/${digest}.json`, {
      method: "POST",
      headers: { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey!, "Content-Type": "application/json", "x-upsert": "true" },
      body: JSON.stringify({ title: typeof body.title === "string" ? body.title.slice(0, 300) : "", path, translation })
    });
    return NextResponse.json({ audioUrl: publicUrl, translation, cached: false });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "ساخت فایل صوتی با خطا روبه‌رو شد." }, { status: 502 });
  }
}
