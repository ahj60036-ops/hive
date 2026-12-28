// يتحقق من رمز الدعوة أو الاستعادة، ثم ينشئ الحساب أو يغيّر كلمة المرور.
// منفصل عن index.ts حتى يمكن اختباره دون اتصال بـ Supabase.
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json; charset=utf-8",
};
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
const fail = (status: number, error: string) => reply(status, { error });
const text = (value: unknown) => (typeof value === "string" ? value : "");

// deno-lint-ignore no-explicit-any
export async function handle(req: Request, admin: any): Promise<Response> {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return fail(405, "طلب غير صالح");

  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== "object") throw new Error("invalid body");
  } catch {
    return fail(400, "طلب غير صالح");
  }

  const kind = text(body.kind);
  const code = text(body.code).trim();
  const password = text(body.password);
  const email = text(body.email).trim().toLowerCase();
  const name = text(body.display_name).trim();

  if (kind !== "invite" && kind !== "reset") return fail(400, "طلب غير صالح");
  if (!code || code.length > 40) return fail(400, "اكتب الرمز كما وصلك");
  // حد bcrypt هو ٧٢ بايت.
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) {
    return fail(400, "كلمة المرور يجب أن تكون ٨ أحرف على الأقل، وغير طويلة جدًا");
  }
  if (kind === "invite") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail(400, "البريد الإلكتروني غير صحيح");
    if (!name || name.length > 60) return fail(400, "اكتب اسمًا لا يزيد على ٦٠ حرفًا");
  }

  const claim = await admin.rpc("claim_access_code", { p_code: code, p_kind: kind });
  if (claim.error) {
    console.error("claim failed", claim.error.message);
    return fail(500, "تعذّر التحقق من الرمز. حاول مرة أخرى");
  }
  const row = claim.data?.[0];
  if (!row) return fail(400, "الرمز غير صحيح أو مستخدم أو منتهي الصلاحية");

  let result;
  try {
    result = kind === "invite"
      ? await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: name } })
      : await admin.auth.admin.updateUserById(row.target_user, { password });
  } catch (error) {
    result = { error };
  }
  if (result.error) {
    // لم يكتمل الطلب، فنعيد الرمز صالحًا للاستخدام.
    const released = await admin.rpc("release_access_code", { p_id: row.code_id });
    if (released.error) console.error("release failed", released.error.message);
    const reason = result.error.code;
    if (reason === "email_exists" || reason === "user_already_exists") return fail(409, "هذا البريد مسجّل من قبل. سجّل الدخول به");
    if (reason === "weak_password") return fail(400, "كلمة المرور ضعيفة. اختر كلمة أقوى");
    if (reason === "same_password") return fail(400, "اختر كلمة مرور مختلفة عن السابقة");
    console.error("redeem failed", reason, result.error.message);
    return fail(500, "تعذّر إكمال الطلب. حاول مرة أخرى");
  }
  return reply(200, { email: result.data.user.email });
}
