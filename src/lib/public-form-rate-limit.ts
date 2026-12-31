import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export async function checkPublicFormRateLimit(request: Request, scope: "support" | "newsletter"): Promise<"allowed" | "limited" | "unavailable"> {
  const secret = process.env.RATE_LIMIT_SECRET;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!secret || !url || !key) return "unavailable";
  const forwarded = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  if (!ip) return "unavailable";
  const identifierHash = createHmac("sha256", secret).update(ip).digest("hex");
  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { "x-rate-limit-scope": scope, "x-rate-limit-hash": identifierHash } },
    });
    const { data, error } = await supabase.rpc("consume_public_form_rate_limit", { p_scope: scope, p_identifier_hash: identifierHash });
    if (error) return "unavailable";
    return data === true ? "allowed" : "limited";
  } catch {
    return "unavailable";
  }
}
