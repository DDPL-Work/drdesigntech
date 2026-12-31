import { Resend } from "resend";
import { stripHeaderBreaks } from "@/lib/botGuard";
import {
  buildFreeQuoteTemplates,
  buildPackageEnquiryTemplates,
  buildNewsletterTemplates,
  buildConsultationTemplates,
  buildCallBookingTemplates,
} from "@/lib/emailTemplates";

const DEFAULT_EMAIL = "contact@drdesigntech.com";
const SITE_BRAND = "Dr. Design";

const TEMPLATE_BUILDERS = {
  quote: buildFreeQuoteTemplates,
  package: buildPackageEnquiryTemplates,
  newsletter: buildNewsletterTemplates,
  consultation: buildConsultationTemplates,
  booking: buildCallBookingTemplates,
};

function formatSender(rawFrom) {
  const from = (rawFrom || DEFAULT_EMAIL).trim();
  return from.includes("<") ? from : `${SITE_BRAND} <${from}>`;
}

function maskEmail(email = "") {
  const [local = "", domain = ""] = String(email).split("@");
  if (!domain) return "***";
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || apiKey === "re_your_api_key_here") {
    throw new Error(
      "RESEND_API_KEY is not configured in the server environment.",
    );
  }

  const from = formatSender(process.env.RESEND_FROM_EMAIL);
  const to = (
    process.env.RESEND_TO_EMAIL ||
    process.env.RESEND_FROM_EMAIL ||
    DEFAULT_EMAIL
  )
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  return {
    resend: new Resend(apiKey),
    from,
    to: to.length > 0 ? to : [DEFAULT_EMAIL],
  };
}

/**
 * Send both the internal team email and the customized user reply email via Resend.
 */
export async function sendFormEmails(formType, data, requestId = "no-req-id") {
  const buildTemplates = TEMPLATE_BUILDERS[formType];
  if (!buildTemplates) {
    console.warn("[Resend] Unsupported form type", { requestId, formType });
    throw new Error(`Unsupported form type: ${formType}`);
  }

  const startedAt = Date.now();
  const { resend, from, to } = getResendConfig();
  const { admin, user } = buildTemplates(data);
  const hasUserEmail = Boolean(data.email);

  console.info("[Resend] Dispatching emails", {
    requestId,
    formType,
    from,
    adminRecipients: to.map(maskEmail),
    userRecipient: hasUserEmail ? maskEmail(data.email) : "(none provided)",
    adminSubject: admin.subject,
    userSubject: hasUserEmail ? user.subject : "(skipped — no email)",
  });

  const safeUserEmail = hasUserEmail ? stripHeaderBreaks(data.email) : "";
  const safeAdminSubject = stripHeaderBreaks(admin.subject);
  const safeUserSubject = stripHeaderBreaks(user.subject);

  const adminPayload = {
    from,
    to,
    subject: safeAdminSubject,
    html: admin.html,
    ...(safeUserEmail ? { replyTo: safeUserEmail } : {}),
  };

  const sends = [resend.emails.send(adminPayload)];
  if (safeUserEmail) {
    sends.push(
      resend.emails.send({
        from,
        to: [safeUserEmail],
        replyTo: to[0],
        subject: safeUserSubject,
        html: user.html,
      }),
    );
  }

  const [adminResult, userResult] = await Promise.all(sends);
  const resendDurationMs = Date.now() - startedAt;

  if (adminResult.error) {
    console.error("[Resend] Admin email delivery failed", {
      requestId,
      formType,
      resendDurationMs,
      error: adminResult.error,
    });
    throw new Error(
      adminResult.error.message ||
        "Failed to deliver internal notification email.",
    );
  }
  if (userResult?.error) {
    console.error("[Resend] User reply email delivery failed", {
      requestId,
      formType,
      resendDurationMs,
      error: userResult.error,
    });
    throw new Error(
      userResult.error.message || "Failed to deliver user reply email.",
    );
  }

  const result = {
    adminEmailId: adminResult.data?.id ?? null,
    userEmailId: userResult?.data?.id ?? null,
  };

  console.info("[Resend] Emails delivered successfully", {
    requestId,
    formType,
    resendDurationMs,
    ...result,
  });

  return result;
}
