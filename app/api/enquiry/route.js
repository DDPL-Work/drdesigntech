import { NextResponse } from 'next/server';
import { sendFormEmails } from '@/lib/resend';
import { verifyEnquirySubmission } from '@/lib/botGuard';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 32 * 1024; // 32 KB limit against payload-flood DoS

const clean = (value, maxLength = 2000) =>
  String(value ?? '')
    .trim()
    .slice(0, maxLength);

function validateAndNormalize(body) {
  const formType = clean(body?.formType || 'quote', 32).toLowerCase();
  const email = clean(body?.email, 254);

  if (formType === 'consultation') {
    const name = clean(body?.name, 120);
    const phoneDigits = clean(body?.phone, 30).replace(/\D/g, '');
    if (name.length < 2 || phoneDigits.length < 7) {
      return { error: 'Please provide a valid name and phone number.' };
    }
    if (email && !EMAIL_PATTERN.test(email)) {
      return { error: 'Please enter a valid email address.' };
    }

    return {
      formType,
      payload: {
        name,
        phone: clean(body?.phone, 30),
        email,
        service: clean(body?.service || 'Web Development', 100),
        message: clean(body?.message, 2500),
        source: clean(body?.source || 'Reach-to-Us Consultation Form', 120),
        page: clean(body?.page, 500),
      },
    };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (formType === 'newsletter') {
    return {
      formType,
      payload: {
        email,
        source: clean(body?.source || 'Newsletter form', 120),
        page: clean(body?.page, 500),
      },
    };
  }

  const name = clean(body?.name, 120);
  const phoneDigits = clean(body?.phone, 30).replace(/\D/g, '');
  if (name.length < 2 || phoneDigits.length < 7) {
    return { error: 'Please provide a valid name, phone number, and email address.' };
  }

  if (formType === 'package') {
    const business = clean(body?.business, 160);
    const planTitle = clean(body?.planTitle || body?.plan, 160);
    if (business.length < 2 || !planTitle) {
      return { error: 'Please provide your business name and selected package.' };
    }

    return {
      formType,
      payload: {
        name,
        business,
        phone: clean(body?.phone, 30),
        email,
        website: clean(body?.website, 300),
        notes: clean(body?.notes, 2000),
        orderId: clean(body?.orderId, 60),
        planId: clean(body?.planId, 80),
        planTitle,
        price: clean(body?.price, 40),
        gst: clean(body?.gst, 40),
        duration: clean(body?.duration, 60),
        region: clean(body?.region, 60),
        source: clean(body?.source || 'Offers checkout', 120),
        page: clean(body?.page, 500),
      },
    };
  }

  if (formType === 'booking') {
    const meetingTime = clean(body?.meetingTime, 120);
    const meetingMode = clean(body?.meetingMode, 100);
    if (!meetingTime) {
      return { error: 'Please select a preferred call date and time slot.' };
    }

    return {
      formType,
      payload: {
        name,
        phone: clean(body?.phone, 30),
        email,
        company: clean(body?.company, 160),
        topic: clean(body?.topic || body?.service || 'General Consultation', 140),
        service: clean(body?.service || body?.topic || 'General Consultation', 140),
        bookingRef: clean(body?.bookingRef, 60),
        meetingTime,
        meetingMode: meetingMode || 'Google Meet',
        message: clean(body?.message, 2500),
        source: clean(body?.source || 'Call booking', 120),
        page: clean(body?.page, 500),
      },
    };
  }

  if (formType === 'quote') {
    const message = clean(body?.message, 2500);
    if (message.length < 2) {
      return { error: 'Please share brief project details.' };
    }

    return {
      formType,
      payload: {
        name,
        phone: clean(body?.phone, 30),
        email,
        service: clean(body?.service || 'Website', 100),
        message,
        source: clean(body?.source || 'Free quote pop-up', 120),
        page: clean(body?.page, 500),
      },
    };
  }

  return { error: 'Invalid form submission type.' };
}

export async function POST(request) {
  const requestId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  const startedAt = Date.now();

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    console.warn('[BotGuard /api/enquiry] Rejected non-JSON Content-Type', {
      requestId,
      contentType: contentType || '(missing)',
    });
    return NextResponse.json({ ok: false, error: 'Unsupported media type.' }, { status: 415 });
  }

  let body;
  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      console.warn('[BotGuard /api/enquiry] Payload exceeded size limit', {
        requestId,
        bytes: rawText.length,
      });
      return NextResponse.json({ ok: false, error: 'Request payload is too large.' }, { status: 413 });
    }
    body = JSON.parse(rawText);
  } catch (parseErr) {
    console.warn('[API /api/enquiry] Invalid JSON payload', {
      requestId,
      durationMs: Date.now() - startedAt,
      error: parseErr?.message || 'JSON parse failure',
    });
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const requestedType = clean(body?.formType || 'quote', 32).toLowerCase();
  const requestedSource = clean(body?.source || '', 120);

  console.info('[API /api/enquiry] Request received', {
    requestId,
    formType: requestedType,
    source: requestedSource || '(unspecified)',
  });

  try {
    const guard = await verifyEnquirySubmission(request, body);
    if (guard.honeypot) {
      console.warn('[BotGuard /api/enquiry] Honeypot triggered — skipping email send', {
        requestId,
        formType: requestedType,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json({ ok: true });
    }
    if (!guard.ok) {
      console.warn('[BotGuard /api/enquiry] Blocked automated/invalid submission', {
        requestId,
        formType: requestedType,
        status: guard.status,
        reason: guard.reason,
        durationMs: Date.now() - startedAt,
      });
      const headers = {};
      if (guard.retryAfterSec) {
        headers['Retry-After'] = String(guard.retryAfterSec);
      }
      return NextResponse.json(
        { ok: false, error: guard.userMessage || 'Security verification failed.' },
        { status: guard.status || 403, headers }
      );
    }

    const { formType, payload, error } = validateAndNormalize(body);
    if (error) {
      console.warn('[API /api/enquiry] Validation failed', {
        requestId,
        formType: requestedType,
        error,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json({ ok: false, error }, { status: 400 });
    }

    const result = await sendFormEmails(formType, payload, requestId);

    console.info('[API /api/enquiry] Request completed', {
      requestId,
      formType,
      status: 200,
      durationMs: Date.now() - startedAt,
      ...result,
    });

    return NextResponse.json({ ok: true, requestId, ...result });
  } catch (err) {
    console.error('[API /api/enquiry] Request failed', {
      requestId,
      formType: requestedType,
      status: 500,
      durationMs: Date.now() - startedAt,
      error: err?.message || String(err),
    });
    return NextResponse.json(
      { ok: false, requestId, error: 'Unable to send email right now. Please try again.' },
      { status: 500 }
    );
  }
}
