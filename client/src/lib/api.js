// Base URL of the Express API. Empty string = same origin (Vite proxies /api in dev).
// For a separately-hosted API set VITE_API_URL in client/.env (e.g. https://api.example.com).
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

/** True when the API is reachable and MongoDB is connected. */
async function inquiriesAvailable(signal) {
  try {
    const res = await fetch(`${API_BASE}/api/health`, { signal });
    if (!res.ok) return false;
    const body = await res.json();
    return body.db === 'connected';
  } catch {
    return false;
  }
}

export async function submitInquiry(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    // Skip the POST (and a noisy 503) when no database is configured.
    if (!(await inquiriesAvailable(controller.signal))) {
      return { ok: false, message: 'The inquiry form is temporarily unavailable.' };
    }
    const res = await fetch(`${API_BASE}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, message: body.message || 'The form could not be submitted right now.' };
    return { ok: true, message: body.message };
  } catch {
    return { ok: false, message: 'The form service is unavailable right now.' };
  } finally {
    clearTimeout(timer);
  }
}
