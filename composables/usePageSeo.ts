import { seo } from '~/data/site'

type PageSeo = {
  /** Page title without the site suffix. Empty for the home page. */
  title?: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** Share image path or URL; defaults to the site share image. */
  image?: MaybeRefOrGetter<string | undefined>
  imageAlt?: MaybeRefOrGetter<string | undefined>
  /** Pixel size of `image`, so share cards can lay it out before fetching it. */
  imageWidth?: number
  imageHeight?: number
  /** Headline for share cards, used as is (no site suffix); defaults to the page title. */
  shareTitle?: MaybeRefOrGetter<string | undefined>
  type?: 'website' | 'article'
}

/**
 * Absolute origin of the live site: NUXT_PUBLIC_SITE_URL, else the request origin.
 * Empty while prerendering without NUXT_PUBLIC_SITE_URL, because the build's own
 * origin (localhost) must never end up in canonical or share URLs.
 */
export function useSiteOrigin() {
  const configured = (useRuntimeConfig().public.siteUrl as string || '').trim()
  // A value set without a scheme (e.g. "orngneup.dev") is read as https.
  if (configured) return (/^https?:\/\//i.test(configured) ? configured : `https://${configured}`).replace(/\/+$/, '')
  if (import.meta.prerender) return ''
  return useRequestURL().origin.replace(/\/$/, '')
}

/**
 * Title, description, canonical URL and Open Graph / Twitter tags for one page.
 * The title suffix comes from the titleTemplate in app.vue.
 */
export function usePageSeo(page: PageSeo) {
  const route = useRoute()
  const origin = useSiteOrigin()

  // Canonical drops the query string (e.g. ?noboot) and any trailing slash.
  const url = computed(() => origin + (route.path === '/' ? '/' : route.path.replace(/\/$/, '')))
  const title = computed(() => toValue(page.title) || '')
  const fullTitle = computed(() => (title.value ? `${title.value} · ${seo.siteName}` : seo.defaultTitle))
  const shareTitle = computed(() => toValue(page.shareTitle) || fullTitle.value)
  const image = computed(() => {
    const src = toValue(page.image) || seo.shareImage
    return src.startsWith('http') ? src : origin + src
  })

  useHead({
    title: title,
    link: origin ? [{ rel: 'canonical', href: url }] : [],
  })

  useSeoMeta({
    description: () => toValue(page.description),
    ogTitle: shareTitle,
    ogDescription: () => toValue(page.description),
    ogType: page.type ?? 'website',
    ogUrl: () => (origin ? url.value : undefined),
    ogSiteName: seo.siteName,
    ogImage: () => (origin ? image.value : undefined),
    ogImageAlt: () => toValue(page.imageAlt) || shareTitle.value,
    ogImageWidth: page.imageWidth,
    ogImageHeight: page.imageHeight,
    twitterCard: 'summary_large_image',
    twitterTitle: shareTitle,
    twitterDescription: () => toValue(page.description),
    twitterImage: () => (origin ? image.value : undefined),
    twitterImageAlt: () => toValue(page.imageAlt) || shareTitle.value,
  })
}
