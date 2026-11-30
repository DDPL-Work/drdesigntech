/**
 * Submit quote, package enquiry, or newsletter forms to the Next.js Resend API route.
 */
export async function submitFormApi(payload, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));
    return {
      ok: response.ok && data?.ok !== false,
      data,
      error: data?.error || (response.ok ? null : 'Request failed'),
    };
  } catch (err) {
    console.error('[API /api/enquiry] Network error:', err);
    return {
      ok: false,
      data: null,
      error: 'Unable to reach email service right now.',
    };
  } finally {
    clearTimeout(timer);
  }
}
