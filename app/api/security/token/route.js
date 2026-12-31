import { NextResponse } from 'next/server';
import { SECURITY_COOKIE_NAME, issueSecurityChallenge } from '@/lib/botGuard';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const result = issueSecurityChallenge(request);

  if (!result.ok) {
    const headers = { 'Cache-Control': 'no-store, no-cache, must-revalidate' };
    if (result.retryAfterSec) {
      headers['Retry-After'] = String(result.retryAfterSec);
    }
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status, headers }
    );
  }

  const response = NextResponse.json(
    {
      ok: true,
      token: result.token,
      challenge: result.challenge,
      difficulty: result.difficulty,
      expiresAt: result.expiresAt,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        Pragma: 'no-cache',
      },
    }
  );

  response.cookies.set(SECURITY_COOKIE_NAME, result.cookieValue, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 1800,
  });

  return response;
}
