// Vercel Edge Function, run daily by the cron jobs in vercel.json.
// Supabase pauses free projects after about a week of low activity, so this
// makes a few read-only requests to keep the database active.
export const config = { runtime: "edge" };

const REQUESTS = 3;

export default async function handler(): Promise<Response> {
  const url = process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return Response.json({ ok: false, error: "not configured" }, { status: 503 });

  try {
    for (let i = 0; i < REQUESTS; i++) {
      const res = await fetch(`${url}/rest/v1/rpc/get_visitor_count`, {
        method: "POST",
        headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: "{}",
      });
      if (!res.ok) throw new Error(`Supabase responded ${res.status}`);
    }
    return Response.json({ ok: true });
  } catch (err) {
    // A failed run shows up in the Vercel cron logs.
    console.error("keep-alive failed", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
