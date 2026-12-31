import { createHmac } from "node:crypto";
import { createClient } from "@/lib/supabase/server";

export async function checkPublicFormRateLimit(request: Request, scope: "support" | "newsletter"): Promise<"allowed" | "limited" | "unavailable"> {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!secret) return "unavailable";
  const forwarded = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  if (!ip) return "unavailable";
  const identifierHash = createHmac("sha256", secret).update(ip).digest("hex");
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("consume_public_form_rate_limit", {
      p_scope: scope, p_identifier_hash: identifierHash, p_max_requests: 5, p_window_seconds: 900,
    });
    if (error) return "unavailable";
    return data === true ? "allowed" : "limited";
  } catch { return "unavailable"; }
}
