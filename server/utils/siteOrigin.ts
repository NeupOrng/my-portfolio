import type { H3Event } from 'h3'

/**
 * Live site origin: NUXT_PUBLIC_SITE_URL if set, else the request's own origin.
 * A value set without a scheme (e.g. "orngneup.dev") is read as https, so
 * sitemap and robots URLs are always absolute.
 */
export function siteOrigin(event: H3Event) {
  const configured = (useRuntimeConfig(event).public.siteUrl as string || '').trim()
  const origin = configured
    ? (/^https?:\/\//i.test(configured) ? configured : `https://${configured}`)
    : getRequestURL(event).origin
  return origin.replace(/\/+$/, '')
}
