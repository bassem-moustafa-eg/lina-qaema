import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const out = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  const url = Deno.env.get('SUPABASE_URL') ?? '';
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const admin = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let payload: Record<string, unknown> = {};
  try {
    payload = await req.json();
  } catch {
    return out({ error: 'bad-json' }, 400);
  }
  const email = String(payload.email ?? '').trim().toLowerCase();
  const action = String(payload.action ?? 'send');
  if (!email || email.indexOf('@') < 1) return out({ error: 'email' }, 400);

  let userId = '';
  const created = await admin.auth.admin.createUser({ email, email_confirm: true });
  if (created.data && created.data.user) {
    userId = created.data.user.id;
  } else {
    const list = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    const hit = (list.data?.users ?? []).find((u) => (u.email ?? '').toLowerCase() === email);
    if (!hit) return out({ error: 'user' }, 500);
    userId = hit.id;
  }

  if (action === 'send') {
    const existing = await admin
      .from('lina_login_codes')
      .select('created_at')
      .eq('user_id', userId)
      .maybeSingle();
    if (existing.data) {
      const age = Date.now() - new Date(String(existing.data.created_at)).getTime();
      if (age < 45000) return out({ ok: true, throttled: true });
    }
    const code = String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
    const now = new Date();
    const written = await admin.from('lina_login_codes').upsert({
      user_id: userId,
      email,
      code,
      expires_at: new Date(now.getTime() + 15 * 60000).toISOString(),
      used: false,
      created_at: now.toISOString(),
    });
    if (written.error) return out({ error: 'code', detail: written.error.message }, 500);
    return out({ ok: true });
  }

  if (action === 'verify') {
    const code = String(payload.code ?? '').replace(/\D/g, '');
    if (code.length !== 6) return out({ error: 'format' }, 400);
    const row = await admin.from('lina_login_codes').select('*').eq('user_id', userId).maybeSingle();
    if (!row.data) return out({ error: 'no-code' }, 400);
    if (row.data.used) return out({ error: 'used' }, 400);
    if (new Date(String(row.data.expires_at)).getTime() < Date.now()) return out({ error: 'expired' }, 400);
    if (String(row.data.code) !== code) return out({ error: 'wrong' }, 400);
    await admin.from('lina_login_codes').update({ used: true }).eq('user_id', userId);
    const link = await admin.auth.admin.generateLink({ type: 'magiclink', email });
    const hashed = (link.data?.properties as { hashed_token?: string } | undefined)?.hashed_token;
    if (!hashed) return out({ error: 'link' }, 500);
    const res = await fetch(`${url}/auth/v1/verify`, {
      method: 'POST',
      headers: { apikey: service, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'magiclink', token_hash: hashed }),
    });
    const session = await res.json();
    if (!res.ok) return out({ error: 'session', detail: session }, 500);
    return out({ ok: true, session });
  }

  return out({ error: 'action' }, 400);
});
