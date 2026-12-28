<template>
  <div class="on-paper">
    <article>
      <header class="article-head mx-auto max-w-site px-5 pt-14 md:px-10 md:pt-20">
        <NuxtLink to="/blog" class="caps inline-flex items-center gap-2 text-muted no-underline hover:underline">
          <ArrowIcon class="-rotate-90" /> All writing
        </NuxtLink>
        <h1 class="article-title heading mt-8 md:mt-10">{{ currentBlog.title }}</h1>
        <dl class="article-meta mono">
          <div>
            <dt class="sr-only">Published</dt>
            <dd><time :datetime="iso">{{ formatted }}</time></dd>
          </div>
          <div v-if="currentBlog.category">
            <dt class="sr-only">Category</dt>
            <dd>{{ currentBlog.category }}</dd>
          </div>
          <div>
            <dt class="sr-only">Reading time</dt>
            <dd>{{ readMinutes }} min read</dd>
          </div>
          <div v-if="currentBlog.tags.length" class="article-tags">
            <dt class="sr-only">Tags</dt>
            <dd>
              <ul>
                <li v-for="tag in currentBlog.tags" :key="tag">{{ tag }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </header>

      <figure v-if="currentBlog.cover" class="article-hero mx-auto max-w-site px-5 md:px-10">
        <div class="hud">
          <img v-ghost
            :src="currentBlog.cover"
            :alt="coverAlt"
            :class="{ 'is-cropped': currentBlog.coverPosition }"
            :style="currentBlog.coverPosition ? { objectPosition: currentBlog.coverPosition } : undefined"
            :width="currentBlog.coverPosition ? 1248 : currentBlog.coverSize?.width"
            :height="currentBlog.coverPosition ? 624 : currentBlog.coverSize?.height"
            fetchpriority="high"
            decoding="async"
          >
        </div>
        <figcaption v-if="currentBlog.coverCaption">{{ currentBlog.coverCaption }}</figcaption>
      </figure>

      <div class="mx-auto max-w-site px-5 pb-24 pt-12 md:px-10 md:pb-28 md:pt-16">
        <div class="prose-article mx-auto" v-html="content" />
      </div>
    </article>

    <RelatedArticles :current-id="currentBlog.id" :tags="currentBlog.tags" />
  </div>
</template>

<script lang="ts" setup>
const blogStore = useBlogStore()
const route = useRoute()
const { currentBlog } = storeToRefs(blogStore)

await Promise.all([
  blogStore.fetchBlogById(route.params.id.toString()),
  blogStore.fetchBlog(),
])

const coverAlt = computed(() => currentBlog.value.coverAlt || `Cover illustration for “${currentBlog.value.title}”`)
const published = computed(() => new Date(currentBlog.value.createdAt).toISOString())
// Only a real later edit counts as a modification; otherwise it is the publish date.
const modified = computed(() =>
  currentBlog.value.updatedAt ? new Date(currentBlog.value.updatedAt).toISOString() : published.value,
)
// A dedicated share image is 1200×630; a plain cover's size isn't known here.
const hasShareImage = Boolean(currentBlog.value.shareImage)

usePageSeo({
  title: () => currentBlog.value.seoTitle || currentBlog.value.title,
  shareTitle: () => currentBlog.value.shareTitle,
  description: () => currentBlog.value.excerpt,
  image: () => currentBlog.value.shareImage || currentBlog.value.cover || undefined,
  imageAlt: () => coverAlt.value,
  imageWidth: hasShareImage ? 1200 : undefined,
  imageHeight: hasShareImage ? 630 : undefined,
  type: 'article',
})

// Structured data for the article, built from the post itself.
const origin = useSiteOrigin()
useHead({
  meta: [
    { name: 'author', content: 'Orng Neup' },
    { property: 'article:published_time', content: () => published.value },
    { property: 'article:modified_time', content: () => modified.value },
    ...(origin ? [{ property: 'article:author', content: origin + '/about' }] : []),
    ...(currentBlog.value.category ? [{ property: 'article:section', content: currentBlog.value.category }] : []),
    ...currentBlog.value.tags.map((tag) => ({ property: 'article:tag', content: tag })),
  ],
  script: [{
    type: 'application/ld+json',
    key: 'ld-article',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: currentBlog.value.seoTitle || currentBlog.value.title,
      description: currentBlog.value.excerpt,
      datePublished: published.value,
      dateModified: modified.value,
      image: origin && currentBlog.value.cover
        ? [currentBlog.value.shareImage, currentBlog.value.cover].filter(Boolean).map((src) => origin + src)
        : undefined,
      articleSection: currentBlog.value.category,
      keywords: currentBlog.value.tags.join(', '),
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Orng Neup', url: origin ? origin + '/' : undefined },
      publisher: { '@type': 'Person', name: 'Orng Neup', url: origin ? origin + '/' : undefined },
      mainEntityOfPage: origin ? origin + route.path : undefined,
    }),
  }],
})

const content = computed(() => currentBlog.value.htmlContent ?? '')
const date = computed(() => new Date(currentBlog.value.createdAt))
const iso = computed(() => date.value.toISOString().slice(0, 10))
const formatted = computed(() =>
  date.value.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }),
)
const readMinutes = computed(() =>
  Math.max(1, Math.round((currentBlog.value.content ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).length / 220)),
)
</script>

<style scoped>
.article-title {
  max-width: 900px;
  font-size: clamp(2.125rem, 1.55rem + 2.2vw, 3.5rem);
  line-height: 1.08;
}

/* One ruled strip: date, category and reading time, then tags on their own line. */
.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 0;
  max-width: 900px;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line-paper);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--on-paper);
}
.article-meta > div { display: flex; align-items: baseline; }
.article-meta dd { margin: 0; }
.article-meta > div:not(.article-tags) + div:not(.article-tags)::before {
  content: "/";
  margin: 0 0.75rem;
  color: var(--on-paper-muted);
}
/* On narrow screens a wrapped "/" would start a line; spaced items read cleaner. */
@media (max-width: 479px) {
  .article-meta { column-gap: 1.25rem; }
  .article-meta > div::before { display: none; }
}
.article-tags { flex-basis: 100%; margin-top: 0.25rem; font-size: 0.8125rem; color: var(--on-paper-muted); }
.article-tags ul { display: flex; flex-wrap: wrap; gap: 0.375rem 1rem; }
.article-tags li::before { content: "#"; opacity: 0.6; }

.article-hero { margin-top: 2.5rem; }
@media (min-width: 768px) { .article-hero { margin-top: 3.5rem; } }
.article-hero img {
  display: block;
  width: 100%;
  height: auto;
  background: var(--paper-sunk);
}
/* Optional wide crop, only for covers that set coverPosition. */
.article-hero img.is-cropped {
  aspect-ratio: 2 / 1;
  object-fit: cover;
}
.article-hero figcaption {
  max-width: 45rem;
  margin-top: 0.75rem;
  font-size: 0.75rem;
  line-height: 1.5;
  color: var(--on-paper-muted);
}
@media (min-width: 768px) {
  .article-hero figcaption { font-size: 0.8125rem; }
}
</style>
