<template>
  <div>
    <!-- Who and what, with the facts beside it -->
    <section class="on-ink">
      <div class="mx-auto grid max-w-site gap-12 px-5 pb-20 pt-14 md:px-10 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div class="lg:col-span-7">
          <NuxtLink to="/work" class="caps inline-flex items-center gap-2 text-muted no-underline hover:underline">
            <ArrowIcon class="-rotate-90" /> All work
          </NuxtLink>
          <h1 class="display mt-8 text-[clamp(3.25rem,1.6rem+6.4vw,6rem)] md:mt-10">{{ project.name }}</h1>
          <p class="pitch mt-6">{{ project.pitch }}</p>
          <p class="lede mt-6 text-muted">{{ project.summary }}</p>
          <div class="mt-10 flex flex-wrap gap-3">
            <a
              v-for="(link, i) in project.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="btn"
              :class="i === 0 ? 'btn-signal' : 'btn-line'"
            >{{ link.label }} <ArrowIcon class="btn-arrow" /></a>
          </div>
        </div>

        <dl class="facts lg:col-span-4 lg:col-start-9 lg:self-end">
          <div v-for="fact in project.facts" :key="fact.label" class="fact">
            <dt class="caps text-muted">{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
          <div class="fact">
            <dt class="caps text-muted">Stack</dt>
            <dd>
              <ul class="mono flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- The problem, then the product -->
    <section class="on-paper">
      <div class="mx-auto max-w-site px-5 py-24 md:px-10 md:py-32">
        <div class="grid gap-8 lg:grid-cols-12">
          <h2 class="heading text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] lg:col-span-5">The problem</h2>
          <div class="space-y-6 lg:col-span-6 lg:col-start-7">
            <p v-for="(para, i) in project.problem" :key="i" :class="i === 0 ? 'lede' : 'lede text-muted'">{{ para }}</p>
          </div>
        </div>

        <figure class="mt-20">
          <ul class="shots">
            <li v-for="shot in project.shots" :key="shot.src">
              <img :src="shot.src" :alt="shot.alt" :width="shot.width" :height="shot.height" loading="lazy" decoding="async">
            </li>
          </ul>
          <figcaption class="mt-4 max-w-[60ch] text-sm text-muted">{{ project.shotsCaption }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- What it does -->
    <section class="on-paper border-t hairline">
      <div class="mx-auto max-w-site px-5 py-24 md:px-10">
        <h2 class="heading text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)]">What it does</h2>
        <div class="mt-12 border-t border-[var(--on-paper)]">
          <div v-for="group in project.features" :key="group.group" class="feature-row">
            <h3 class="caps text-muted">{{ group.group }}</h3>
            <ul class="space-y-3">
              <li v-for="item in group.items" :key="item" class="point">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- The hard parts -->
    <section class="on-ink">
      <div class="mx-auto max-w-site px-5 py-24 md:px-10 md:py-32">
        <div class="grid gap-8 lg:grid-cols-12">
          <h2 class="heading text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] lg:col-span-6">The hard parts, done properly.</h2>
          <p class="lede text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
            Tickets, capacity and check-in are where an event app breaks under a real crowd. These are the decisions that keep it honest.
          </p>
        </div>
        <ul class="mt-16 grid border-t hairline md:grid-cols-2">
          <li v-for="(item, i) in project.highlights" :key="item.title" class="highlight" :class="i % 2 === 1 ? 'is-right' : 'is-left'">
            <h3 class="highlight-title">{{ item.title }}</h3>
            <p class="mt-3 max-w-[52ch] text-muted">{{ item.body }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Stack -->
    <section class="on-paper">
      <div class="mx-auto max-w-site px-5 py-24 md:px-10">
        <h2 class="heading text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)]">Stack</h2>
        <dl class="mt-12 border-t border-[var(--on-paper)]">
          <div v-for="row in project.stack" :key="row.layer" class="stack-row">
            <dt class="caps text-muted">{{ row.layer }}</dt>
            <dd>{{ row.choice }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Close -->
    <section class="on-ink">
      <div class="mx-auto max-w-site px-5 py-28 md:px-10 md:py-36">
        <h2 class="display text-[clamp(2.75rem,1.4rem+5vw,5.5rem)]">Have something<br>to build?</h2>
        <div class="mt-12 flex flex-wrap gap-3">
          <NuxtLink to="/contact" class="btn btn-signal">Start a conversation <ArrowIcon class="btn-arrow" /></NuxtLink>
          <NuxtLink to="/work" class="btn btn-line">See all work</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { projects } from '~/data/site'

const route = useRoute()
const found = projects.find((p) => p.slug === route.params.slug)
if (!found) throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
const project = found

usePageSeo({
  title: `${project.name}: ${project.kind.split(' · ')[0]}`,
  // The screens are tall WebP mockups, which share cards crop badly, so the
  // page keeps the site share image until a 1200×630 card exists.
  description: project.description,
})
</script>

<style scoped>
.pitch {
  max-width: 24em;
  font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem);
  font-weight: 300;
  letter-spacing: -0.02em;
  line-height: 1.25;
}
.facts { border-top: 1px solid var(--line-ink); }
.fact {
  display: grid;
  gap: 0.375rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line-ink);
}
.fact dd { margin: 0; }

.shots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}
@media (min-width: 768px) { .shots { gap: 2.5rem; } }
@media (max-width: 559px) {
  .shots { grid-template-columns: repeat(3, 70%); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 0.5rem; }
  .shots li { scroll-snap-align: start; }
}
.shots img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--line-paper);
  background: var(--paper-sunk);
}

.feature-row,
.stack-row {
  display: grid;
  gap: 0.75rem 2.5rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid var(--line-paper);
}
@media (min-width: 900px) {
  .feature-row,
  .stack-row { grid-template-columns: 12rem 1fr; }
}
.feature-row ul { max-width: 60ch; }
.stack-row { padding: 1.25rem 0; }
.stack-row dd { margin: 0; max-width: 60ch; }
.point {
  position: relative;
  padding-left: 1.1rem;
}
.point::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 5px;
  height: 5px;
  border: 1px solid var(--on-paper);
}

.highlight {
  padding: 2rem 0;
  border-bottom: 1px solid var(--line-ink);
}
@media (min-width: 768px) {
  .highlight.is-left { padding-right: 2.5rem; }
  .highlight.is-right { padding-left: 2.5rem; border-left: 1px solid var(--line-ink); }
}
.highlight-title {
  font-size: clamp(1.25rem, 1rem + 0.8vw, 1.625rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
</style>
