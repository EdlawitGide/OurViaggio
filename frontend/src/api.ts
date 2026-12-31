export const tok = (c: string) => localStorage.getItem("tok:" + c) || "";
export const setTok = (c: string, t: string) => localStorage.setItem("tok:" + c, t);
export async function api<T>(path: string, code?: string, opts: RequestInit = {}): Promise<T> {
  let r: Response;
  try {
    r = await fetch("/api" + path, { ...opts, signal: opts.signal ?? AbortSignal.timeout(90000), headers: { "Content-Type": "application/json", ...(code ? { "X-Token": tok(code) } : {}) } });
  } catch (e: any) {
    if (e?.name === "TimeoutError" || e?.name === "AbortError") throw new Error("That took too long. The free server may be waking up, try again in a moment.");
    throw new Error("Could not reach the server. Check your connection and try again.");
  }
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.detail || r.statusText); }
  return r.json();
}
