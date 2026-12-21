// Calls checkout-api (same origin, behind the gateway that adds x-user-id for a signed-in shopper).
export async function api<T>(method: 'GET' | 'POST' | 'DELETE', path: string, body?: unknown): Promise<T> {
  const r = await fetch(`/api${path}`, { method, headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status}`);
  return r.json() as Promise<T>;
}
export const startSession = (email: string) => api('POST', '/sessions', { email });
export const quote = (postcode?: string) => api<{ minDays: number; maxDays: number; carrierDate: string | null }>('POST', '/quote', { postcode });
