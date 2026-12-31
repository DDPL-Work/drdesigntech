import crypto from 'node:crypto';

export const SECURITY_COOKIE_NAME = 'dd_fg_sid';
const TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MIN_SERVER_ELAPSED_MS = 800; // Server-enforced minimum delay between challenge and submit
const MIN_CLIENT_ELAPSED_MS = 1000; // Minimum dwell time on page before submission
const POW_DIFFICULTY = 3; // 3 leading hex zeros (~4,096 SHA-256 ops = ~10ms in browser)

const BAD_UA_PATTERN =
  /\b(curl|wget|python-requests|python-urllib|httpx|aiohttp|scrapy|libwww-perl|lwp-trivial|go-http-client|java\/|okhttp|postmanruntime|insomnia|sqlmap|nikto|nessus|masscan|zgrab|gobuster|dirbuster|nuclei|acunetix|havij|headlesschrome|phantomjs|slimerjs|puppeteer|playwright|selenium)\b/i;

const DISPOSABLE_DOMAINS = new Set([
  '10minutemail.com',
  '10minutemail.net',
  'dispostable.com',
  'fakeinbox.com',
  'guerrillamail.com',
  'guerrillamail.info',
  'guerrillamail.net',
  'guerrillamail.org',
  'maildrop.cc',
  'mailinator.com',
  'mailnesia.com',
  'mintemail.com',
  'mohmal.com',
  'sharklasers.com',
  'temp-mail.org',
  'tempmail.com',
  'tempmailo.com',
  'throwawaymail.com',
  'trashmail.com',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
]);

// Process-scoped stores (attached to globalThis to survive Next dev HMR)
const globalStore = globalThis;
if (!globalStore.__ddBotGuard) {
  globalStore.__ddBotGuard = {
    usedNonces: new Map(),
    ipWindow: new Map(),
    contactWindow: new Map(),
    tokenFetchWindow: new Map(),
  };
}
const store = globalStore.__ddBotGuard;

function pruneMap(map, now, ttlMs, maxSize = 5000) {
  if (map.size <= maxSize && map.size % 100 !== 0) return;
  for (const [k, v] of map.entries()) {
    const exp = typeof v === 'number' ? v : v?.resetAt || 0;
    if (exp <= now) map.delete(k);
  }
  while (map.size > maxSize) {
    const firstKey = map.keys().next().value;
    if (firstKey === undefined) break;
    map.delete(firstKey);
  }
}

function checkRateBucket(map, key, limit, windowMs, now = Date.now()) {
  pruneMap(map, now, windowMs);
  const current = map.get(key);
  if (!current || current.resetAt <= now) {
    map.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs };
  }
  if (current.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: current.resetAt,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }
  current.count += 1;
  return { allowed: true, remaining: limit - current.count, resetAt: current.resetAt };
}

function getSecret() {
  const base =
    process.env.BOT_GUARD_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim() ||
    'dr-design-fallback-guard-key';
  return crypto.createHash('sha256').update(`ddpl-bot-guard:${base}`).digest();
}

export function getClientIp(request) {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

function shortHash(val = '') {
  return crypto.createHash('sha256').update(String(val)).digest('hex').slice(0, 16);
}

function signPayload(b64Payload) {
  return crypto
    .createHmac('sha256', getSecret())
    .update(b64Payload)
    .digest('base64url');
}

function safeEqual(a = '', b = '') {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function stripHeaderBreaks(value = '') {
  return String(value).replace(/[\r\n\0]+/g, ' ').trim();
}

export function checkOriginAndHeaders(request) {
  const ua = (request.headers.get('user-agent') || '').trim();
  if (!ua || ua.length < 8 || BAD_UA_PATTERN.test(ua)) {
    return { ok: false, reason: 'Automated user-agent rejected' };
  }

  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site') {
    return { ok: false, reason: `Cross-site request blocked (${secFetchSite})` };
  }

  const host = (
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    ''
  )
    .split(',')[0]
    .trim()
    .toLowerCase();

  const originHeader = request.headers.get('origin') || request.headers.get('referer') || '';
  if (!originHeader) {
    return { ok: false, reason: 'Missing Origin / Referer header' };
  }

  try {
    const reqOriginHost = new URL(originHeader).host.toLowerCase();
    const allowedHosts = new Set([host].filter(Boolean));
    const configuredSite = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;
    if (configuredSite) {
      try {
        const cfgHost = new URL(configuredSite).host.toLowerCase();
        allowedHosts.add(cfgHost);
        allowedHosts.add(cfgHost.replace(/^www\./, ''));
        allowedHosts.add(`www.${cfgHost.replace(/^www\./, '')}`);
      } catch {}
    }

    if (allowedHosts.size > 0 && !allowedHosts.has(reqOriginHost)) {
      return { ok: false, reason: `Origin mismatch (${reqOriginHost})` };
    }
  } catch {
    return { ok: false, reason: 'Invalid Origin / Referer URL' };
  }

  return { ok: true, ua, ip: getClientIp(request) };
}

/**
 * Issue a signed, short-lived PoW security challenge bound to IP + User-Agent + HttpOnly cookie.
 */
export function issueSecurityChallenge(request) {
  const headerCheck = checkOriginAndHeaders(request);
  if (!headerCheck.ok) {
    return { ok: false, status: 403, error: headerCheck.reason };
  }

  const rate = checkRateBucket(store.tokenFetchWindow, `tok:${headerCheck.ip}`, 30, 60 * 1000);
  if (!rate.allowed) {
    return { ok: false, status: 429, error: 'Too many token requests.', retryAfterSec: rate.retryAfterSec };
  }

  const now = Date.now();
  const payload = {
    n: crypto.randomBytes(12).toString('hex'),
    iat: now,
    exp: now + TOKEN_TTL_MS,
    d: POW_DIFFICULTY,
    ip: shortHash(headerCheck.ip),
    ua: shortHash(headerCheck.ua),
  };

  const b64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = signPayload(b64);
  const token = `${b64}.${sig}`;
  const cookieSig = signPayload(`cookie:${payload.n}:${payload.ip}`);

  return {
    ok: true,
    token,
    challenge: payload.n,
    difficulty: POW_DIFFICULTY,
    issuedAt: now,
    expiresAt: payload.exp,
    cookieValue: `${payload.n}.${cookieSig}`,
  };
}

function verifySpamPatterns(body) {
  const formType = String(body?.formType || '').toLowerCase();
  const email = String(body?.email || '').trim().toLowerCase();

  if (email) {
    const domain = email.split('@')[1] || '';
    if (DISPOSABLE_DOMAINS.has(domain)) {
      return 'Please use a valid business or personal email address.';
    }
  }

  // Prevent email header injection (CRLF)
  for (const field of ['name', 'email', 'phone', 'service', 'topic', 'bookingRef']) {
    const val = body?.[field];
    if (typeof val === 'string' && /[\r\n]/.test(val)) {
      return 'Invalid characters detected in form input.';
    }
  }

  if (formType !== 'newsletter') {
    const combined = `${body?.message || ''}\n${body?.notes || ''}`;
    const urlMatches = combined.match(/https?:\/\/|www\./gi) || [];
    if (urlMatches.length >= 3) {
      return 'Too many links included in your message.';
    }
    if (/<script\b|javascript:|\[url=|\b(viagra|cialis|casino|crypto pump|forex signal|seo backlinks)\b/i.test(combined)) {
      return 'Message flagged as automated spam.';
    }
  }

  return null;
}

/**
 * Full server-side verification for /api/enquiry POST requests.
 */
export async function verifyEnquirySubmission(request, body) {
  const now = Date.now();

  // 1. Check all honeypot fields silently first
  const honeypotValue =
    body?.website_hp || body?.website_url || body?.company_fax || body?.fax_number || '';
  if (String(honeypotValue).trim() !== '') {
    return { ok: true, honeypot: true };
  }

  // 2. Enforce same-origin browser request headers
  const headerCheck = checkOriginAndHeaders(request);
  if (!headerCheck.ok) {
    return { ok: false, status: 403, reason: headerCheck.reason, userMessage: 'Request blocked by security policy.' };
  }

  // 3. Per-IP burst / flood protection (max 5 submissions per 10 mins)
  const ipRate = checkRateBucket(store.ipWindow, `sub:${headerCheck.ip}`, 5, 10 * 60 * 1000, now);
  if (!ipRate.allowed) {
    return {
      ok: false,
      status: 429,
      retryAfterSec: ipRate.retryAfterSec,
      reason: `IP rate limit exceeded (${headerCheck.ip})`,
      userMessage: 'Too many requests in a short time. Please wait a few minutes and try again.',
    };
  }

  // 4. Verify signed security token & PoW proof & HttpOnly cookie
  const sec = body?.sec || {};
  const token = String(sec.token || '');
  const proofNonce = String(sec.proofNonce ?? '');

  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return {
      ok: false,
      status: 403,
      reason: 'Missing or malformed security token',
      userMessage: 'Security verification failed. Please refresh the page and try again.',
    };
  }

  const expectedSig = signPayload(parts[0]);
  if (!safeEqual(parts[1], expectedSig)) {
    return {
      ok: false,
      status: 403,
      reason: 'Invalid HMAC token signature',
      userMessage: 'Security verification failed. Please refresh the page and try again.',
    };
  }

  let tokenPayload;
  try {
    tokenPayload = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
  } catch {
    return {
      ok: false,
      status: 403,
      reason: 'Unreadable token payload',
      userMessage: 'Security verification failed. Please refresh the page and try again.',
    };
  }

  if (!tokenPayload?.n || !tokenPayload?.iat || !tokenPayload?.exp || now > tokenPayload.exp) {
    return {
      ok: false,
      status: 403,
      reason: 'Security token expired',
      userMessage: 'Your form session expired. Please refresh and submit again.',
    };
  }

  // Bind token to requesting IP & User-Agent
  if (tokenPayload.ip !== shortHash(headerCheck.ip) || tokenPayload.ua !== shortHash(headerCheck.ua)) {
    return {
      ok: false,
      status: 403,
      reason: 'Token IP/UA mismatch',
      userMessage: 'Security verification failed. Please refresh the page and try again.',
    };
  }

  // Verify HttpOnly session cookie matches token nonce
  const cookieVal = request.cookies?.get(SECURITY_COOKIE_NAME)?.value || '';
  const expectedCookieVal = `${tokenPayload.n}.${signPayload(`cookie:${tokenPayload.n}:${tokenPayload.ip}`)}`;
  if (!cookieVal || !safeEqual(cookieVal, expectedCookieVal)) {
    return {
      ok: false,
      status: 403,
      reason: 'Missing or mismatched HttpOnly security cookie',
      userMessage: 'Browser cookies are required to submit forms securely. Please refresh and try again.',
    };
  }

  // Verify single-use nonce replay prevention
  pruneMap(store.usedNonces, now, TOKEN_TTL_MS);
  if (store.usedNonces.has(tokenPayload.n)) {
    return {
      ok: false,
      status: 403,
      reason: 'Token replay detected',
      userMessage: 'This submission was already processed. Please try again cleanly.',
    };
  }

  // Verify Proof-of-Work hash
  const targetPrefix = '0'.repeat(Number(tokenPayload.d || POW_DIFFICULTY));
  const powHash = crypto
    .createHash('sha256')
    .update(`${tokenPayload.n}:${proofNonce}`)
    .digest('hex');
  if (!proofNonce || !powHash.startsWith(targetPrefix)) {
    return {
      ok: false,
      status: 403,
      reason: 'Proof-of-Work verification failed',
      userMessage: 'Security challenge failed. Please try again.',
    };
  }

  // Enforce minimum timing & real user interaction telemetry
  if (now - tokenPayload.iat < MIN_SERVER_ELAPSED_MS) {
    return {
      ok: false,
      status: 429,
      reason: `Submitted too quickly after token issue (${now - tokenPayload.iat}ms)`,
      userMessage: 'Please wait a moment before submitting the form.',
    };
  }

  if (sec.hadInteraction !== true || Number(sec.clientElapsedMs || 0) < MIN_CLIENT_ELAPSED_MS) {
    return {
      ok: false,
      status: 403,
      reason: 'No human interaction or sub-second submit telemetry',
      userMessage: 'Automated submission blocked. Please interact with the form normally and try again.',
    };
  }

  // Mark nonce as consumed immediately after passing crypto checks
  store.usedNonces.set(tokenPayload.n, tokenPayload.exp);

  // 5. Optional Cloudflare Turnstile verification if TURNSTILE_SECRET_KEY is configured
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret && sec.turnstileToken) {
    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: String(sec.turnstileToken),
          remoteip: headerCheck.ip,
        }),
      });
      const verifyJson = await verifyRes.json();
      if (!verifyJson?.success) {
        return {
          ok: false,
          status: 403,
          reason: 'Cloudflare Turnstile verification failed',
          userMessage: 'Security verification failed. Please retry.',
        };
      }
    } catch {
      return {
        ok: false,
        status: 503,
        reason: 'Turnstile verification service unreachable',
        userMessage: 'Unable to verify security check right now.',
      };
    }
  }

  // 6. Per-email / per-phone rate limit (max 3 per 15 mins per contact)
  const contactKey = (body?.email || body?.phone || '').trim().toLowerCase();
  if (contactKey) {
    const cRate = checkRateBucket(store.contactWindow, `c:${contactKey}`, 3, 15 * 60 * 1000, now);
    if (!cRate.allowed) {
      return {
        ok: false,
        status: 429,
        retryAfterSec: cRate.retryAfterSec,
        reason: `Repeated submissions from contact (${contactKey.slice(0, 4)}***)`,
        userMessage: 'You have already submitted recently. Our team will connect with you shortly.',
      };
    }
  }

  // 7. Content spam / link-bomb / CRLF check
  const spamReason = verifySpamPatterns(body);
  if (spamReason) {
    return {
      ok: false,
      status: 400,
      reason: `Spam filter: ${spamReason}`,
      userMessage: spamReason,
    };
  }

  return { ok: true, ip: headerCheck.ip };
}
