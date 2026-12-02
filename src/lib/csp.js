/**
 * Content-Security-Policy for futurebits.tech.
 * JSON-LD and GA init are inline scripts, so script-src includes 'unsafe-inline'.
 * GA script/connect hosts are listed so consent-granted loads are not blocked.
 */
export function buildContentSecurityPolicy({ dev = false } = {}) {
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    // `next dev` evaluates webpack modules with eval(); without it the page never hydrates.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://67uizwknbuzxqhet.public.blob.vercel-storage.com https://www.google-analytics.com https://www.googletagmanager.com",
    "font-src 'self' data:",
    "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://analytics.google.com",
    "frame-src 'none'",
    // Safari upgrades http://localhost assets to https under this directive, so keep it to production.
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export const CONTENT_SECURITY_POLICY = buildContentSecurityPolicy();
