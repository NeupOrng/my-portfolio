<template>
  <section v-if="related.length" class="related border-t" aria-labelledby="related-heading">
    <div class="mx-auto max-w-site px-5 pb-24 pt-14 md:px-10 md:pb-28 md:pt-16">
      <h2 id="related-heading" class="heading text-[clamp(1.625rem,1.35rem+1vw,2.125rem)]">More writing</h2>
      <ul class="mt-8 border-t border-[var(--on-paper)]">
        <li v-for="post in related" :key="post.id">
          <NuxtLink :to="`/blog/${post.id}`" class="related-row group">
            <span class="related-thumb">
              <img v-ghost
                v-if="post.cover"
                :src="post.cover"
                alt=""
                width="480"
                height="320"
                loading="lazy"
                decoding="async"
              >
            </span>
            <span class="related-body">
              <span class="related-title">{{ post.title }}</span>
              <span class="related-meta mono">
                <span v-if="post.category || post.tags.length">{{ post.category || post.tags[0] }}</span>
                <time :datetime="isoDay(post.createdAt)">{{ longDay(post.createdAt) }}</time>
                <span>{{ readMinutes(post) }} min read</span>
              </span>
            </span>
            <ArrowIcon class="related-arrow" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { IBlog } from '~/models'

const props = withDefaults(defineProps<{ currentId: string; tags?: string[]; limit?: number }>(), {
  tags: () => [],
  limit: 3,
})

const { blogs } = storeToRefs(useBlogStore())

// Other posts, most shared tags first, then newest. Real posts only; no filler.
const related = computed(() => {
  const own = new Set(props.tags.map((t) => t.toLowerCase()))
  return (blogs.value as IBlog[])
    .filter((b) => b.id !== props.currentId)
    .map((b) => ({ post: b, shared: b.tags.filter((t) => own.has(t.toLowerCase())).length }))
    .sort((a, b) => b.shared - a.shared || +new Date(b.post.createdAt) - +new Date(a.post.createdAt))
    .slice(0, props.limit)
    .map(({ post }) => post)
})

// Same estimate as the article header: about 220 words a minute, markup ignored.
const readMinutes = (post: IBlog) =>
  Math.max(1, Math.round((post.content ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).length / 220))
const isoDay = (d: Date) => new Date(d).toISOString().slice(0, 10)
const longDay = (d: Date) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })
</script>

<style scoped>
.related { border-color: var(--line-paper); }

/* Ruled rows like the blog index, with a thumbnail; the whole row is the link. */
.related-row {
  display: grid;
  grid-template-columns: 8.5rem 1fr auto;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--line-paper);
  color: inherit;
  text-decoration: none;
}
@media (min-width: 768px) {
  .related-row { grid-template-columns: 15rem 1fr auto; gap: 2.5rem; padding: 1.75rem 0; }
}
/* Phones: thumbnail on top at full width, text below; the whole block stays one link. */
@media (max-width: 479px) {
  .related-row { grid-template-columns: 1fr; gap: 1rem; padding: 1.5rem 0; }
  .related-arrow { display: none; }
}
.related-thumb {
  display: block;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border: 1px solid var(--line-paper);
  background: var(--paper-sunk);
}
.related-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.related-body { display: grid; gap: 0.75rem; min-width: 0; }
.related-title {
  font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.625rem);
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.2;
  text-wrap: balance;
}
.related-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0;
  font-size: 0.8125rem;
  color: var(--on-paper-muted);
}
.related-meta > * + *::before { content: "/"; margin: 0 0.625rem; opacity: 0.7; }
.related-meta > :first-child { color: var(--on-paper); }
.related-thumb img { transition: opacity 220ms var(--ease-out); }
.related-row:hover .related-thumb img { opacity: 0.88; }
.related-row:hover .related-title { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.15em; }
.related-row:focus-visible { outline: 2px solid var(--on-paper); outline-offset: 4px; }
.related-arrow { transition: transform 220ms var(--ease-out); }
.related-row:hover .related-arrow { transform: translate(3px, -3px); }
@media (prefers-reduced-motion: reduce) {
  .related-arrow,
  .related-thumb img { transition: none; }
}
</style>
