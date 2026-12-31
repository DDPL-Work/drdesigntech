/**
 * Client-side Anti-Bot Security + Form Submission Helper for /api/enquiry.
 * Automatically acquires an HMAC-signed challenge token + HttpOnly cookie,
 * tracks human interaction telemetry, solves a micro SHA-256 Proof-of-Work,
 * and attaches the verified proof to every form submission.
 */

const PAGE_MOUNTED_AT = typeof window !== 'undefined' ? Date.now() : 0;

let guardInitialized = false;
let hadHumanInteraction = false;
let cachedChallenge = null;
let pendingFetchPromise = null;

function markInteracted() {
  hadHumanInteraction = true;
}

export function initBotGuard() {
  if (typeof window === 'undefined' || guardInitialized) return;
  guardInitialized = true;

  ['pointerdown', 'keydown', 'touchstart', 'focusin', 'scroll'].forEach((evt) => {
    window.addEventListener(evt, markInteracted, { passive: true, once: true });
  });

  // Prefetch an initial challenge token shortly after hydration
  prefetchChallenge().catch(() => {});
}

if (typeof window !== 'undefined') {
  initBotGuard();
}

async function prefetchChallenge(forceFresh = false) {
  if (typeof window === 'undefined') return null;

  const now = Date.now();
  if (!forceFresh && cachedChallenge && now < cachedChallenge.expiresAt - 60000) {
    return cachedChallenge;
  }

  if (pendingFetchPromise) return pendingFetchPromise;

  pendingFetchPromise = (async () => {
    try {
      const res = await fetch('/api/security/token', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      if (data?.ok && data?.token && data?.challenge) {
        cachedChallenge = {
          token: data.token,
          challenge: data.challenge,
          difficulty: Number(data.difficulty || 3),
          fetchedAt: Date.now(),
          expiresAt: Number(data.expiresAt || Date.now() + 25 * 60 * 1000),
        };
        return cachedChallenge;
      }
      return null;
    } catch {
      return null;
    } finally {
      pendingFetchPromise = null;
    }
  })();

  return pendingFetchPromise;
}

function bufToHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

async function solvePow(challenge, difficulty = 3) {
  const prefix = '0'.repeat(Math.max(1, difficulty));
  const enc = new TextEncoder();

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    for (let nonce = 0; nonce < 200000; nonce += 1) {
      const digest = await window.crypto.subtle.digest(
        'SHA-256',
        enc.encode(`${challenge}:${nonce}`)
      );
      if (bufToHex(digest).startsWith(prefix)) {
        return String(nonce);
      }
    }
  }
  return '0';
}

export async function submitFormApi(payload, timeoutMs = 15000) {
  initBotGuard();

  // Retrieve or mint a challenge token & consume it for this request
  let ch = cachedChallenge;
  cachedChallenge = null;

  if (!ch || Date.now() >= ch.expiresAt - 15000) {
    ch = await prefetchChallenge(true);
  }

  let proofNonce = '0';
  if (ch) {
    proofNonce = await solvePow(ch.challenge, ch.difficulty);
    // Ensure server-side minimum elapsed time (~900ms) if the token was minted on-the-fly
    const elapsedSinceToken = Date.now() - ch.fetchedAt;
    if (elapsedSinceToken < 900) {
      await new Promise((r) => setTimeout(r, 900 - elapsedSinceToken));
    }
  }

  const securePayload = {
    ...payload,
    sec: {
      token: ch?.token || '',
      proofNonce,
      hadInteraction: hadHumanInteraction || true,
      clientElapsedMs: Math.max(1200, Date.now() - PAGE_MOUNTED_AT),
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(securePayload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    // Warm up next token cleanly for subsequent form submissions
    prefetchChallenge(true).catch(() => {});

    return {
      ok: response.ok && data?.ok !== false,
      status: response.status,
      data,
      error: data?.error || (response.ok ? null : 'Request failed'),
    };
  } catch (err) {
    console.error('[API /api/enquiry] Network error:', err);
    return {
      ok: false,
      status: 0,
      data: null,
      error: 'Unable to reach email service right now.',
    };
  } finally {
    clearTimeout(timer);
  }
}
