// تُنشر مع verify_jwt = false لأن مستخدمها لم يسجّل الدخول بعد، والرمز نفسه هو التصريح.
import { createClient } from "npm:@supabase/supabase-js@2";
import { handle } from "./handler.ts";

// المفتاح السري يوفّره Supabase للخدمة تلقائيًا، ولا يُكتب في الكود.
const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  secretKeys.default ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

Deno.serve((req) => handle(req, admin));
