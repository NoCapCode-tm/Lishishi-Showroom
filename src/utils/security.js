/**
 * Security utilities for static luxury showroom client hygiene:
 * - Strict XSS/control character stripping for form inputs
 * - URL protocol allowlist (https/http only)
 * - Email header injection (CRLF) prevention
 * - Honeypot + minimum dwell timing + client-side cooldown rate limiter
 */

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F<>]/g;
const CRLF_RE = /[\r\n]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_RE, '').trim().slice(0, maxLength);
}

export function sanitizeSingleLine(value, maxLength = 160) {
  return sanitizeText(value, maxLength).replace(CRLF_RE, ' ').trim();
}

export function isValidEmail(email) {
  const clean = sanitizeSingleLine(email, 254);
  return EMAIL_RE.test(clean);
}

export function sanitizeWebsiteUrl(rawUrl) {
  const cleaned = sanitizeSingleLine(rawUrl, 300);
  if (!cleaned) return '';
  const withScheme = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    return parsed.href;
  } catch {
    return '';
  }
}

export function createSubmissionGuard(cooldownMs = 15000, minDwellMs = 1500) {
  const mountedAt = Date.now();
  let lastSubmitAt = 0;

  return {
    check({ honeypotValue = '' } = {}) {
      if (honeypotValue && honeypotValue.trim().length > 0) {
        return { allowed: false, reason: 'bot_detected' };
      }
      const now = Date.now();
      if (now - mountedAt < minDwellMs) {
        return { allowed: false, reason: 'too_fast' };
      }
      if (lastSubmitAt > 0 && now - lastSubmitAt < cooldownMs) {
        return { allowed: false, reason: 'rate_limited' };
      }
      lastSubmitAt = now;
      return { allowed: true, reason: null };
    }
  };
}

export function buildSafeMailto(recipientEmail, subject, bodyLines) {
  const cleanSubject = sanitizeSingleLine(subject, 180);
  const cleanBody = bodyLines
    .map((line) => sanitizeText(line, 400))
    .join('\n')
    .slice(0, 1800);

  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(cleanBody)}`;
}
