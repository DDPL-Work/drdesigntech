import { NextResponse } from 'next/server';

const BLOCKED_PROBE_PATHS =
  /\/(\.env|\.git|\.svn|\.hg|\.htaccess|\.htpasswd|wp-admin|wp-login\.php|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|pma|adminer|cgi-bin|vendor\/phpunit|boaform|HNAP1|solr|actuator\/env|server-status)(\/|$|\?)/i;

const BLOCKED_PHP_ASPX = /\.(php|asp|aspx|jsp|cgi)(\?|$)/i;

const MALICIOUS_BOT_UA =
  /\b(sqlmap|nikto|nessus|masscan|zgrab|gobuster|dirbuster|nuclei|acunetix|havij|netsparker|appscan|w3af|wpscan|skipfish|jorgee|morfeus|mj12bot|ahrefsbot|semrushbot|dotbot|blexbot|petalbot|bytespider|gptbot|ccbot|claudebot|anthropic-ai|omgilibot)\b/i;

const CLI_API_UA =
  /\b(curl|wget|python-requests|python-urllib|httpx|aiohttp|scrapy|libwww-perl|lwp-trivial|go-http-client|postmanruntime|insomnia|httpie|headlesschrome|phantomjs|puppeteer|playwright|selenium)\b/i;

// Edge-level API sliding window map
const edgeStore = globalThis;
if (!edgeStore.__ddEdgeLimit) {
  edgeStore.__ddEdgeLimit = new Map();
}
const edgeLimitMap = edgeStore.__ddEdgeLimit;

function getEdgeIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    'unknown'
  ).trim();
}

function checkEdgeApiLimit(ip, isPost) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxHits = isPost ? 20 : 60;
  const key = `${ip}:${isPost ? 'P' : 'G'}`;

  if (edgeLimitMap.size > 3000) {
    for (const [k, entry] of edgeLimitMap.entries()) {
      if (entry.resetAt <= now) edgeLimitMap.delete(k);
    }
  }

  const entry = edgeLimitMap.get(key);
  if (!entry || entry.resetAt <= now) {
    edgeLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }
  if (entry.count >= maxHits) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true };
}

function applySecurityHeaders(response) {
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-DNS-Prefetch-Control', 'off');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  return response;
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get('user-agent') || '';
  const isApi = pathname.startsWith('/api/');

  // 1. Immediately block vulnerability scanner probe paths
  if (BLOCKED_PROBE_PATHS.test(pathname) || BLOCKED_PHP_ASPX.test(pathname)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // 2. Block known malicious vulnerability scanners & aggressive scrapers
  if (MALICIOUS_BOT_UA.test(ua)) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  // 3. Protect /api/* routes from direct CLI / automated HTTP abuse & cross-site forgery
  if (isApi) {
    if (!ua.trim() || CLI_API_UA.test(ua)) {
      return NextResponse.json(
        { ok: false, error: 'Automated requests are not permitted.' },
        { status: 403 }
      );
    }

    const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
    if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'same-site') {
      return NextResponse.json(
        { ok: false, error: 'Cross-site API requests are blocked.' },
        { status: 403 }
      );
    }

    const ip = getEdgeIp(request);
    const rate = checkEdgeApiLimit(ip, request.method === 'POST');
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please slow down.' },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfter) },
        }
      );
    }
  }

  const response = NextResponse.next();
  return applySecurityHeaders(response);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|assets/|favicon.*|apple-touch-icon.png|android-chrome.*|site.webmanifest).*)',
  ],
};
