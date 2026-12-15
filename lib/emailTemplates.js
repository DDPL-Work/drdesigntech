const DEFAULT_SITE_URL = 'https://drdesigntech.com';
const DEFAULT_CONTACT_EMAIL = 'contact@drdesigntech.com';
const WHATSAPP_NUMBER = '917217052558';

/** Escape HTML special characters before interpolating user data into email HTML. */
export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBrandUrls() {
  const siteUrl = (
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    DEFAULT_SITE_URL
  ).replace(/\/+$/, '');
  return {
    siteUrl,
    logoUrl: `${siteUrl}/assets/logo.png`,
    contactEmail: (process.env.RESEND_FROM_EMAIL || DEFAULT_CONTACT_EMAIL)
      .split(',')[0]
      .trim(),
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  };
}

function getIstTimestamp() {
  return new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function formatDetailRows(rows) {
  return rows
    .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
    .map(
      ([label, val, isRawHtml]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e6eef5;width:150px;font-size:13px;font-weight:700;color:#51607a;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e6eef5;font-size:14px;font-weight:600;color:#0e1b2e;vertical-align:top;">
            ${isRawHtml ? val : escapeHtml(val)}
          </td>
        </tr>
      `
    )
    .join('');
}

/**
 * Structured notification layout for internal admin emails (contains full submitted details).
 */
function wrapAdminEmailLayout({
  preheader = '',
  badge,
  accentColor = '#0b4db5',
  heading,
  subheading,
  bodyHtml,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  footerNote,
}) {
  const { siteUrl, logoUrl, contactEmail } = getBrandUrls();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eaf5f8;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0e1b2e;">
  ${
    preheader
      ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(
          preheader
        )}</div>`
      : ''
  }
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eaf5f8;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(14,27,46,0.18);">
          <tr>
            <td style="background:linear-gradient(135deg,#08204a 0%,#0b4db5 100%);padding:26px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <a href="${escapeHtml(siteUrl)}" style="text-decoration:none;">
                      <img src="${escapeHtml(
                        logoUrl
                      )}" alt="Dr. Design Technology" height="40" style="height:40px;width:auto;display:inline-block;vertical-align:middle;border-radius:8px;background:#ffffff;padding:4px 8px;" />
                    </a>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);color:#ffd76a;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                      ${escapeHtml(badge)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,${accentColor},#5bc4d0,#f5b82e);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:32px 32px 12px;">
              <h1 style="margin:0 0 8px;font-size:24px;line-height:1.25;font-weight:800;color:#0e1b2e;letter-spacing:-0.02em;">
                ${escapeHtml(heading)}
              </h1>
              ${
                subheading
                  ? `<p style="margin:0;font-size:15px;line-height:1.6;color:#51607a;">${escapeHtml(
                      subheading
                    )}</p>`
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="padding:12px 32px 28px;font-size:14.5px;line-height:1.65;color:#23324a;">
              ${bodyHtml}
              ${
                ctaLabel && ctaHref
                  ? `
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                  <tr>
                    <td style="padding-right:10px;padding-bottom:8px;">
                      <a href="${escapeHtml(
                        ctaHref
                      )}" style="display:inline-block;padding:13px 24px;border-radius:999px;background:#0b4db5;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;">
                        ${escapeHtml(ctaLabel)} &rarr;
                      </a>
                    </td>
                    ${
                      secondaryLabel && secondaryHref
                        ? `
                      <td style="padding-bottom:8px;">
                        <a href="${escapeHtml(
                          secondaryHref
                        )}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#eef6f9;border:1px solid #cfe1e7;color:#0e1b2e;font-size:14px;font-weight:700;text-decoration:none;">
                          ${escapeHtml(secondaryLabel)}
                        </a>
                      </td>
                    `
                        : ''
                    }
                  </tr>
                </table>
              `
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="background-color:#f4fafc;padding:20px 32px;border-top:1px solid #e3eff3;">
              <p style="margin:0 0 6px;font-size:12.5px;line-height:1.5;color:#51607a;">
                ${escapeHtml(
                  footerNote ||
                    'Dr. Design Technology Pvt. Ltd. · Mon–Sat, 10 AM – 6 PM IST · Dehradun & Delhi'
                )}
              </p>
              <p style="margin:0;font-size:12px;color:#7a8ba1;">
                <a href="${escapeHtml(
                  siteUrl
                )}" style="color:#0b4db5;text-decoration:none;font-weight:700;">drdesigntech.com</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:${escapeHtml(
                  contactEmail
                )}" style="color:#51607a;text-decoration:none;">${escapeHtml(contactEmail)}</a>
                &nbsp;&middot;&nbsp;
                +91 72170 52558
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Clean, table-free executive email layout for user reply emails.
 * Contains no echoed form fields and no tables.
 */
function wrapUserReplyLayout({
  preheader = '',
  eyebrow,
  heading,
  paragraphs = [],
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  footerNote,
}) {
  const { siteUrl, logoUrl, contactEmail } = getBrandUrls();

  const bodyCopy = paragraphs
    .map(
      (text) =>
        `<p style="margin:0 0 16px;font-size:15.5px;line-height:1.72;color:#334155;">${escapeHtml(
          text
        )}</p>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f2f6fa;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0e1b2e;-webkit-font-smoothing:antialiased;">
  ${
    preheader
      ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(
          preheader
        )}</div>`
      : ''
  }
  <div style="padding:36px 16px;background-color:#f2f6fa;">
    <div style="max-width:580px;margin:0 auto;background-color:#ffffff;border:1px solid #e2eaf2;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px -16px rgba(14,27,46,0.12);">
      <!-- Brand Header -->
      <div style="padding:26px 36px 22px;border-bottom:1px solid #edf2f7;">
        <a href="${escapeHtml(siteUrl)}" style="text-decoration:none;display:inline-block;">
          <img src="${escapeHtml(
            logoUrl
          )}" alt="Dr. Design Technology" height="36" style="height:36px;width:auto;display:block;" />
        </a>
      </div>
      <div style="height:3px;background:linear-gradient(90deg,#0b4db5 0%,#1d7f8c 55%,#f5b82e 100%);"></div>

      <!-- Content -->
      <div style="padding:34px 36px 30px;">
        ${
          eyebrow
            ? `<p style="margin:0 0 10px;font-size:11.5px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#1d7f8c;">${escapeHtml(
                eyebrow
              )}</p>`
            : ''
        }
        <h1 style="margin:0 0 18px;font-size:24px;line-height:1.28;font-weight:800;color:#0e1b2e;letter-spacing:-0.02em;">
          ${escapeHtml(heading)}
        </h1>

        ${bodyCopy}

        ${
          ctaLabel && ctaHref
            ? `
          <div style="margin:26px 0 24px;">
            <a href="${escapeHtml(
              ctaHref
            )}" style="display:inline-block;padding:13px 26px;border-radius:999px;background-color:#0b4db5;color:#ffffff;font-size:14.5px;font-weight:700;text-decoration:none;letter-spacing:-0.01em;">
              ${escapeHtml(ctaLabel)} &rarr;
            </a>
            ${
              secondaryLabel && secondaryHref
                ? `<a href="${escapeHtml(
                    secondaryHref
                  )}" style="display:inline-block;margin-left:14px;padding:12px 4px;color:#0b4db5;font-size:14px;font-weight:700;text-decoration:none;">
                    ${escapeHtml(secondaryLabel)}
                  </a>`
                : ''
            }
          </div>
        `
            : ''
        }

        <div style="margin-top:24px;padding-top:20px;border-top:1px solid #edf2f7;">
          <p style="margin:0;font-size:14.5px;line-height:1.6;color:#0e1b2e;font-weight:700;">
            Warm regards,
          </p>
          <p style="margin:2px 0 0;font-size:14px;line-height:1.6;color:#51607a;">
            The Dr. Design Technology Team
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div style="padding:18px 36px;background-color:#f8fbfd;border-top:1px solid #edf2f7;">
        <p style="margin:0 0 6px;font-size:12px;line-height:1.5;color:#64748b;">
          ${escapeHtml(
            footerNote ||
              'Dr. Design Technology Pvt. Ltd. · Monday to Saturday, 10:00 AM – 6:00 PM IST'
          )}
        </p>
        <p style="margin:0;font-size:12px;color:#7a8ba1;">
          <a href="${escapeHtml(
            siteUrl
          )}" style="color:#0b4db5;text-decoration:none;font-weight:700;">drdesigntech.com</a>
          &nbsp;&middot;&nbsp;
          <a href="mailto:${escapeHtml(
            contactEmail
          )}" style="color:#64748b;text-decoration:none;">${escapeHtml(contactEmail)}</a>
          &nbsp;&middot;&nbsp;
          +91 72170 52558
        </p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * 1. Free Quote Form Templates
 */
export function buildFreeQuoteTemplates(data) {
  const { siteUrl, whatsappUrl } = getBrandUrls();
  const name = data.name || 'Visitor';
  const firstName = String(name).trim().split(/\s+/)[0] || 'there';
  const service = data.service || 'Website';
  const sentAt = getIstTimestamp();

  const adminRows = formatDetailRows([
    ['Client Name', name],
    [
      'Phone / WhatsApp',
      `<a href="tel:${escapeHtml(data.phone)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.phone
      )}</a>`,
      true,
    ],
    [
      'Email Address',
      `<a href="mailto:${escapeHtml(data.email)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.email
      )}</a>`,
      true,
    ],
    [
      'Requested Service',
      `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#e8f1ff;color:#0b4db5;font-size:12.5px;font-weight:800;">${escapeHtml(
        service
      )}</span>`,
      true,
    ],
    ['Lead Source', data.source || 'Free quote pop-up'],
    [
      'Page URL',
      data.page
        ? `<a href="${escapeHtml(data.page)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
            data.page
          )}</a>`
        : '',
      true,
    ],
    ['Received (IST)', sentAt],
  ]);

  const adminHtml = wrapAdminEmailLayout({
    preheader: `New free quote lead from ${name} for ${service}`,
    badge: 'Free Quote Lead',
    accentColor: '#0b4db5',
    heading: `New quote request from ${name}`,
    subheading: `A prospect submitted the Free Quote modal requesting ${service}.`,
    bodyHtml: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6eef5;border-radius:14px;overflow:hidden;margin-bottom:16px;">
        ${adminRows}
      </table>
      <div style="background:#f4fafc;border:1px solid #dbe9ee;border-radius:14px;padding:16px 18px;">
        <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#1d7f8c;margin-bottom:6px;">
          Project Information
        </div>
        <div style="font-size:14.5px;color:#0e1b2e;white-space:pre-line;">
          ${escapeHtml(data.message)}
        </div>
      </div>
    `,
    ctaLabel: `Reply to ${firstName}`,
    ctaHref: `mailto:${data.email}?subject=${encodeURIComponent(
      `Re: Your ${service} quote enquiry — Dr. Design`
    )}`,
    secondaryLabel: 'Chat on WhatsApp',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      `Hi ${firstName}, thanks for your ${service} quote request with Dr. Design!`
    )}`,
    footerNote: 'Internal lead notification generated from the Dr. Design website Free Quote modal.',
  });

  const userHtml = wrapUserReplyLayout({
    preheader: 'Thank you for your quote request — our team will reply within one business day.',
    eyebrow: 'Quote Enquiry Received',
    heading: `Thank you for reaching out, ${firstName}`,
    paragraphs: [
      "We've received your free quote request and shared it with our strategy and engineering team.",
      'Our specialists are reviewing your requirements and will connect with you within one business day (Monday to Saturday, 10:00 AM – 6:00 PM IST) with a tailored roadmap, clear timeline, and transparent pricing.',
      'If you have any extra context or reference links to share, simply reply to this email or reach us directly on WhatsApp.',
    ],
    ctaLabel: 'Explore our work',
    ctaHref: `${siteUrl}/work-we-have-done`,
    secondaryLabel: 'Message on WhatsApp',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      `Hi Dr. Design, I just submitted a quote enquiry and wanted to connect.`
    )}`,
  });

  return {
    admin: {
      subject: `New Free Quote Request — ${service} — ${name}`,
      html: adminHtml,
    },
    user: {
      subject: "We've received your quote request — Dr. Design",
      html: userHtml,
    },
  };
}

/**
 * 2. Package / Payment Enquiry Form Templates
 */
export function buildPackageEnquiryTemplates(data) {
  const { siteUrl, whatsappUrl } = getBrandUrls();
  const name = data.name || 'Customer';
  const firstName = String(name).trim().split(/\s+/)[0] || 'there';
  const planTitle = data.planTitle || 'Offer Package';
  const orderId = data.orderId || 'PKG-ENQUIRY';
  const sentAt = getIstTimestamp();

  const priceDisplay = [data.price, data.gst].filter(Boolean).join(' ');

  const adminRows = formatDetailRows([
    ['Order / Enquiry ID', `<strong style="color:#0b4db5;">${escapeHtml(orderId)}</strong>`, true],
    ['Package Plan', planTitle],
    ['Price', priceDisplay],
    ['Duration', data.duration],
    ['Region', data.region],
    ['Client Name', name],
    ['Business Name', data.business],
    [
      'Phone / WhatsApp',
      `<a href="tel:${escapeHtml(data.phone)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.phone
      )}</a>`,
      true,
    ],
    [
      'Email Address',
      `<a href="mailto:${escapeHtml(data.email)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.email
      )}</a>`,
      true,
    ],
    ['Current Website', data.website],
    ['Received (IST)', sentAt],
  ]);

  const adminHtml = wrapAdminEmailLayout({
    preheader: `Package enquiry ${orderId} from ${data.business || name} (${planTitle})`,
    badge: '15-Min SLA · Package',
    accentColor: '#e0393a',
    heading: `New package enquiry: ${planTitle}`,
    subheading: `${name} from ${data.business || 'a prospective client'} submitted a package checkout enquiry (${orderId}).`,
    bodyHtml: `
      <div style="background:#fff7e6;border:1px solid #f5b82e;border-radius:12px;padding:12px 16px;margin-bottom:16px;font-size:13.5px;font-weight:700;color:#7a4d00;">
        Priority Action: Connect within 15 minutes during working hours (Mon–Sat, 10 AM – 6 PM IST).
      </div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6eef5;border-radius:14px;overflow:hidden;margin-bottom:16px;">
        ${adminRows}
      </table>
      ${
        data.notes
          ? `
        <div style="background:#f4fafc;border:1px solid #dbe9ee;border-radius:14px;padding:16px 18px;">
          <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#1d7f8c;margin-bottom:6px;">
            Client Notes
          </div>
          <div style="font-size:14.5px;color:#0e1b2e;white-space:pre-line;">
            ${escapeHtml(data.notes)}
          </div>
        </div>
      `
          : ''
      }
    `,
    ctaLabel: `Email ${firstName}`,
    ctaHref: `mailto:${data.email}?subject=${encodeURIComponent(
      `Your ${planTitle} enquiry (${orderId}) — Dr. Design`
    )}`,
    secondaryLabel: 'WhatsApp Client',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      `Hi ${firstName}, we received your package enquiry (${orderId}) for ${planTitle}!`
    )}`,
    footerNote: 'Internal package checkout alert generated from drdesigntech.com/checkout.',
  });

  const userHtml = wrapUserReplyLayout({
    preheader:
      'Your package and payment enquiry has been received — our team will connect within 15 minutes.',
    eyebrow: 'Package & Payment Enquiry',
    heading: `We've received your package enquiry, ${firstName}`,
    paragraphs: [
      'Thank you for choosing Dr. Design Technology. We have received your package and payment enquiry, and it has been assigned to our onboarding desk for immediate assistance.',
      'A dedicated specialist will reach out to you within 15 minutes during business hours (Monday to Saturday, 10:00 AM – 6:00 PM IST) to confirm your deliverables and guide you through the next steps.',
      'If your enquiry was submitted outside business hours, our team will prioritize connecting with you first thing on the next working day.',
    ],
    ctaLabel: 'Chat with our team',
    ctaHref: `${whatsappUrl}?text=${encodeURIComponent(
      'Hi Dr. Design, I just submitted a package enquiry and would like to connect.'
    )}`,
    secondaryLabel: 'Browse current offers',
    secondaryHref: `${siteUrl}/offers`,
  });

  return {
    admin: {
      subject: `New Package Enquiry (${orderId}) — ${planTitle} — ${data.business || name}`,
      html: adminHtml,
    },
    user: {
      subject: "We've received your package enquiry — Dr. Design",
      html: userHtml,
    },
  };
}

/**
 * 3. Newsletter Form Templates
 */
export function buildNewsletterTemplates(data) {
  const { siteUrl } = getBrandUrls();
  const subscriberEmail = data.email;
  const source = data.source || 'Newsletter form';
  const sentAt = getIstTimestamp();

  const adminHtml = wrapAdminEmailLayout({
    preheader: `New newsletter sign-up: ${subscriberEmail}`,
    badge: 'New Subscriber',
    accentColor: '#1d7f8c',
    heading: 'New newsletter subscriber',
    subheading: 'Someone subscribed to monthly growth tips and offer alerts.',
    bodyHtml: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6eef5;border-radius:14px;overflow:hidden;">
        ${formatDetailRows([
          [
            'Subscriber Email',
            `<a href="mailto:${escapeHtml(
              subscriberEmail
            )}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(subscriberEmail)}</a>`,
            true,
          ],
          ['Sign-up Source', source],
          [
            'Page URL',
            data.page
              ? `<a href="${escapeHtml(data.page)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
                  data.page
                )}</a>`
              : '',
            true,
          ],
          ['Subscribed (IST)', sentAt],
        ])}
      </table>
    `,
    ctaLabel: 'Open Offers Page',
    ctaHref: `${siteUrl}/offers`,
    footerNote: 'Subscriber record from the Dr. Design website newsletter.',
  });

  const userHtml = wrapUserReplyLayout({
    preheader:
      'Thanks for subscribing to Dr. Design — expect monthly growth tips and early offer updates.',
    eyebrow: 'Newsletter Confirmed',
    heading: 'Thanks for subscribing to Dr. Design!',
    paragraphs: [
      'Thank you for joining the Dr. Design Technology newsletter. Your subscription is now active.',
      'Moving forward, you will receive our monthly updates featuring practical insights on high-converting websites, SEO growth, paid advertising strategies, and business automation — along with early access to seasonal packages and exclusive offers.',
      'We keep every email concise and valuable, sent just once a month with zero spam.',
    ],
    ctaLabel: 'View current offers',
    ctaHref: `${siteUrl}/offers`,
    secondaryLabel: 'Try free website audit',
    secondaryHref: `${siteUrl}/get-your-audit`,
    footerNote:
      'You are receiving this confirmation because you subscribed at drdesigntech.com. Reply anytime to unsubscribe.',
  });

  return {
    admin: {
      subject: `New Newsletter Subscriber — ${subscriberEmail}`,
      html: adminHtml,
    },
    user: {
      subject: 'Welcome to the Dr. Design Newsletter!',
      html: userHtml,
    },
  };
}

/**
 * 4. Free Consultation / Reach-to-Us Form Templates
 */
export function buildConsultationTemplates(data) {
  const { siteUrl, whatsappUrl } = getBrandUrls();
  const name = data.name || 'Visitor';
  const firstName = String(name).trim().split(/\s+/)[0] || 'there';
  const service = data.service || 'Web Development';
  const sentAt = getIstTimestamp();

  const adminRows = formatDetailRows([
    ['Client Name', name],
    [
      'Phone / WhatsApp',
      `<a href="tel:${escapeHtml(data.phone)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.phone
      )}</a>`,
      true,
    ],
    [
      'Email Address',
      data.email
        ? `<a href="mailto:${escapeHtml(data.email)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
            data.email
          )}</a>`
        : 'Not provided',
      Boolean(data.email),
    ],
    [
      'Consultation Topic',
      `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#e6f6f8;color:#1d7f8c;font-size:12.5px;font-weight:800;">${escapeHtml(
        service
      )}</span>`,
      true,
    ],
    ['Lead Source', data.source || 'Reach-to-Us Consultation Form'],
    [
      'Page URL',
      data.page
        ? `<a href="${escapeHtml(data.page)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
            data.page
          )}</a>`
        : '',
      true,
    ],
    ['Received (IST)', sentAt],
  ]);

  const adminHtml = wrapAdminEmailLayout({
    preheader: `New consultation request from ${name} (${service})`,
    badge: 'Free Consultation',
    accentColor: '#1d7f8c',
    heading: `New consultation request from ${name}`,
    subheading: `A visitor submitted the Free Consultation form regarding ${service}.`,
    bodyHtml: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6eef5;border-radius:14px;overflow:hidden;margin-bottom:16px;">
        ${adminRows}
      </table>
      ${
        data.message
          ? `
        <div style="background:#f4fafc;border:1px solid #dbe9ee;border-radius:14px;padding:16px 18px;">
          <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#1d7f8c;margin-bottom:6px;">
            Client Message
          </div>
          <div style="font-size:14.5px;color:#0e1b2e;white-space:pre-line;">
            ${escapeHtml(data.message)}
          </div>
        </div>
      `
          : ''
      }
    `,
    ctaLabel: data.email ? `Reply to ${firstName}` : 'Chat on WhatsApp',
    ctaHref: data.email
      ? `mailto:${data.email}?subject=${encodeURIComponent(
          `Re: Your Free Consultation (${service}) — Dr. Design`
        )}`
      : `${whatsappUrl}?text=${encodeURIComponent(
          `Hi ${firstName}, thanks for requesting a free ${service} consultation with Dr. Design!`
        )}`,
    secondaryLabel: data.email ? 'Chat on WhatsApp' : 'View Website',
    secondaryHref: data.email
      ? `${whatsappUrl}?text=${encodeURIComponent(
          `Hi ${firstName}, thanks for requesting a free ${service} consultation with Dr. Design!`
        )}`
      : siteUrl,
    footerNote: 'Internal lead notification generated from the Dr. Design Free Consultation form.',
  });

  const userHtml = wrapUserReplyLayout({
    preheader:
      'Your free consultation request is confirmed — expect our call or reply within one business day.',
    eyebrow: 'Consultation Confirmed',
    heading: `We've received your consultation request, ${firstName}`,
    paragraphs: [
      'Thank you for reaching out to Dr. Design Technology for a free consultation.',
      'Our consulting team is reviewing your enquiry and will connect within one business day (Monday to Saturday, 10:00 AM – 6:00 PM IST) to arrange a 30-minute strategy session, share an initial audit, and map out your growth roadmap.',
      'If you have a preferred call slot or website link to share beforehand, simply reply to this email or message us directly on WhatsApp.',
    ],
    ctaLabel: 'Try free website audit',
    ctaHref: `${siteUrl}/get-your-audit`,
    secondaryLabel: 'Chat on WhatsApp',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      'Hi Dr. Design, I just booked a free consultation and would like to share a quick note.'
    )}`,
  });

  return {
    admin: {
      subject: `New Consultation Request — ${service} — ${name}`,
      html: adminHtml,
    },
    user: {
      subject: 'Your consultation request is confirmed — Dr. Design',
      html: userHtml,
    },
  };
}

/**
 * 5. Book a Call with Our Experts Templates
 */
export function buildCallBookingTemplates(data) {
  const { siteUrl, whatsappUrl } = getBrandUrls();
  const name = data.name || 'Visitor';
  const firstName = String(name).trim().split(/\s+/)[0] || 'there';
  const meetingTime = data.meetingTime || 'To be confirmed';
  const meetingMode = data.meetingMode || 'Google Meet';
  const topic = data.topic || data.service || 'General Consultation';
  const bookingRef = data.bookingRef || 'DD-CALL';
  const sentAt = getIstTimestamp();

  const adminRows = formatDetailRows([
    ['Booking Ref', `<strong style="color:#0b4db5;">${escapeHtml(bookingRef)}</strong>`, true],
    [
      'Requested Slot',
      `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#fff4d6;color:#8a5a00;font-size:13px;font-weight:800;">${escapeHtml(
        meetingTime
      )}</span>`,
      true,
    ],
    [
      'Meeting Mode',
      `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#e8f1ff;color:#0b4db5;font-size:12.5px;font-weight:800;">${escapeHtml(
        meetingMode
      )}</span>`,
      true,
    ],
    ['Client Name', name],
    ['Company / Website', data.company],
    [
      'Phone / WhatsApp',
      `<a href="tel:${escapeHtml(data.phone)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.phone
      )}</a>`,
      true,
    ],
    [
      'Email Address',
      `<a href="mailto:${escapeHtml(data.email)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
        data.email
      )}</a>`,
      true,
    ],
    ['Discussion Topic', topic],
    ['Lead Source', data.source || 'Call booking'],
    [
      'Page URL',
      data.page
        ? `<a href="${escapeHtml(data.page)}" style="color:#0b4db5;text-decoration:none;">${escapeHtml(
            data.page
          )}</a>`
        : '',
      true,
    ],
    ['Requested (IST)', sentAt],
  ]);

  const adminHtml = wrapAdminEmailLayout({
    preheader: `New 30-min call request from ${name} for ${meetingTime} (${meetingMode})`,
    badge: 'Expert Call Request',
    accentColor: '#f5b82e',
    heading: `Call request from ${name}`,
    subheading: `${name} requested a free 30-minute expert call for ${meetingTime} via ${meetingMode}.`,
    bodyHtml: `
      <div style="background:#fff8e6;border:1px solid #f5dc9a;border-radius:12px;padding:12px 16px;margin-bottom:16px;font-size:13.5px;font-weight:700;color:#7a4d00;">
        Management Action: Confirm this slot (${escapeHtml(meetingTime)}) via ${escapeHtml(
          meetingMode
        )} and send the calendar invite to ${escapeHtml(firstName)}.
      </div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e6eef5;border-radius:14px;overflow:hidden;margin-bottom:16px;">
        ${adminRows}
      </table>
      ${
        data.message
          ? `
        <div style="background:#f4fafc;border:1px solid #dbe9ee;border-radius:14px;padding:16px 18px;">
          <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#1d7f8c;margin-bottom:6px;">
            Discussion Notes
          </div>
          <div style="font-size:14.5px;color:#0e1b2e;white-space:pre-line;">
            ${escapeHtml(data.message)}
          </div>
        </div>
      `
          : ''
      }
    `,
    ctaLabel: `Reply to ${firstName}`,
    ctaHref: `mailto:${data.email}?subject=${encodeURIComponent(
      `Confirmed: Your 30-min Call on ${meetingTime} (${bookingRef}) — Dr. Design`
    )}`,
    secondaryLabel: 'Confirm on WhatsApp',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      `Hi ${firstName}, your 30-minute expert call with Dr. Design (${bookingRef}) is scheduled for ${meetingTime} via ${meetingMode}. Looking forward to speaking with you!`
    )}`,
    footerNote: 'Management call-booking notification generated from the Dr. Design website.',
  });

  const userHtml = wrapUserReplyLayout({
    preheader: `Your 30-minute call request (${bookingRef}) for ${meetingTime} has been received.`,
    eyebrow: 'Call Request Received',
    heading: `Thank you for booking a call, ${firstName}`,
    paragraphs: [
      `We have received your request for a free 30-minute consultation with our experts for ${meetingTime} (${meetingMode}), logged under reference ${bookingRef}.`,
      `Our project strategy specialist is reviewing your topic (${topic}) and will send your calendar confirmation and meeting details via WhatsApp and email ahead of your selected time.`,
      'If you need to reschedule or want to share reference links before we speak, just reply directly to this email or message us on WhatsApp.',
    ],
    ctaLabel: 'Explore our work',
    ctaHref: `${siteUrl}/work-we-have-done`,
    secondaryLabel: 'Message on WhatsApp',
    secondaryHref: `${whatsappUrl}?text=${encodeURIComponent(
      `Hi Dr. Design, I just requested a 30-minute call (${bookingRef}) for ${meetingTime}.`
    )}`,
  });

  return {
    admin: {
      subject: `Call Request (${bookingRef}) — ${meetingTime} — ${name}`,
      html: adminHtml,
    },
    user: {
      subject: `We've received your call request (${bookingRef}) — Dr. Design`,
      html: userHtml,
    },
  };
}
