<template>
  <div>
    <!-- Hero: name, pitch, actions, and the app on three phones -->
    <section class="on-ink">
      <div class="mx-auto grid max-w-site items-center gap-12 px-5 pb-16 pt-12 md:px-10 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div class="lg:col-span-6">
          <nav aria-label="Breadcrumb" class="caps flex items-center gap-2 text-muted">
            <ArrowIcon class="-rotate-90" />
            <NuxtLink to="/work" class="no-underline hover:underline">Work</NuxtLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page" class="text-[var(--on-ink)]">{{ project.name }}</span>
          </nav>
          <h1 class="display title mt-8 md:mt-10">
            {{ project.name }}<span class="title-mark" aria-hidden="true" />
          </h1>
          <p class="pitch mt-6">{{ project.pitch }}</p>
          <ul class="mono meta mt-8" aria-label="Project type">
            <li v-for="item in project.meta" :key="item">{{ item }}</li>
          </ul>
          <div class="mt-10 flex flex-wrap gap-3">
            <a :href="project.links.primary.href" target="_blank" rel="noopener" class="btn btn-signal">
              {{ project.links.primary.label }} <ArrowIcon class="btn-arrow" />
            </a>
            <a :href="project.links.secondary.href" target="_blank" rel="noopener" class="btn btn-line">
              {{ project.links.secondary.label }} <ArrowIcon class="btn-arrow" />
            </a>
          </div>
        </div>

        <figure class="lg:col-span-6">
          <!-- The LCP image: no lazy loading and no fade-in placeholder. -->
          <img
            :src="project.image.src"
            :srcset="srcset"
            sizes="(min-width: 1024px) 560px, 92vw"
            :alt="project.image.alt"
            :width="project.image.width"
            :height="project.image.height"
            class="phones"
            fetchpriority="high"
          >
          <figcaption class="mt-4 text-xs text-muted">{{ project.image.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <div class="on-paper">
      <div class="mx-auto max-w-site px-5 md:px-10">
        <!-- The idea -->
        <section class="split">
          <h2 class="heading section-title">{{ project.idea.title }}</h2>
          <div class="split-body space-y-5">
            <p v-for="(para, i) in project.idea.body" :key="i" class="lede" :class="{ 'text-muted': i > 0 }">{{ para }}</p>
          </div>
        </section>

        <!-- One event, three experiences -->
        <section class="flow">
          <div class="flow-copy">
            <h2 class="heading section-title">{{ project.flow.title }}</h2>
            <p class="mt-6 max-w-[40ch] text-muted">{{ project.flow.body }}</p>
          </div>
          <div class="flow-phones" aria-hidden="true">
            <img v-ghost :src="project.image.src" :srcset="srcset" sizes="(min-width: 1024px) 50vw, 92vw" alt="" :width="project.image.width" :height="project.image.height" loading="lazy" decoding="async">
          </div>
        </section>

        <!-- Organizers -->
        <section class="split">
          <div>
            <h2 class="heading section-title">{{ project.organizers.title }}</h2>
            <p class="mt-6 max-w-[40ch] text-muted">{{ project.organizers.body }}</p>
          </div>
          <ul class="split-body space-y-4">
            <li v-for="item in project.organizers.items" :key="item" class="point">{{ item }}</li>
          </ul>
        </section>

        <!-- Architecture and the decisions behind it -->
        <section class="arch">
          <div class="arch-head">
            <div>
              <h2 class="heading section-title">{{ project.architecture.title }}</h2>
              <p class="mt-6 max-w-[40ch] text-muted">{{ project.architecture.body }}</p>
            </div>
            <figure class="diagram" aria-label="Request path: Telegram users, Nuxt 4 front end, NestJS API, then PostgreSQL, Drizzle ORM and Cloudflare R2">
              <ol class="diagram-path">
                <li v-for="(node, i) in project.architecture.path" :key="node.name" class="node" :class="{ 'node-api': i === project.architecture.path.length - 1 }">
                  <img v-ghost v-if="node.icon" :src="node.icon" alt="" width="48" height="48" class="chip" loading="lazy" decoding="async">
                  <span class="node-name">{{ node.name }}</span>
                  <span class="mono node-role">{{ node.role }}</span>
                </li>
              </ol>
              <ul class="diagram-stores">
                <li v-for="store in project.architecture.stores" :key="store.name" class="store">
                  <img v-ghost v-if="store.icon" :src="store.icon" alt="" width="32" height="32" class="chip chip-sm" loading="lazy" decoding="async">
                  <span>{{ store.name }}</span>
                </li>
              </ul>
            </figure>
          </div>

          <ul class="highlights">
            <li v-for="item in project.highlights" :key="item.title" class="highlight">
              <h3 class="highlight-title">{{ item.title }}</h3>
              <p class="mt-2 text-muted">{{ item.body }}</p>
            </li>
          </ul>
        </section>

        <!-- Stack (as text, when there is no stack image) -->
        <section v-if="!project.stackImage" class="stack" aria-labelledby="stack-title">
          <h2 id="stack-title" class="caps text-muted">Technology stack</h2>
          <ul class="stack-row">
            <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
          </ul>
        </section>
      </div>
    </div>

    <!-- Stack as a logo grid -->
    <section v-if="project.stackImage" class="on-ink" aria-labelledby="stack-heading">
      <div class="stack-band mx-auto max-w-site px-5 py-20 md:px-10 md:py-28">
        <div>
          <h2 id="stack-heading" class="heading section-title">One stack, one owner.</h2>
          <p class="mt-6 max-w-[40ch] text-muted">Every layer was chosen, wired together and deployed by <NuxtLink to="/about" class="underline hover:text-[var(--on-ink)]">one engineer</NuxtLink>, from the Telegram sign-in to the CI pipeline.</p>
        </div>
        <img v-ghost
          :src="project.stackImage.src"
          :alt="project.stackImage.alt"
          :width="project.stackImage.width"
          :height="project.stackImage.height"
          class="stack-image"
          loading="lazy"
          decoding="async"
        >
      </div>
    </section>

    <!-- Close -->
    <section class="on-ink" :class="{ 'border-t hairline': project.stackImage }">
      <div class="mx-auto max-w-site px-5 py-20 md:px-10 md:py-28">
        <h2 class="heading close-title">{{ project.closing.title }}</h2>
        <p class="lede mt-6 max-w-[38em] text-muted">{{ project.closing.body }}</p>
        <div class="close-actions mt-10">
          <a :href="project.links.primary.href" target="_blank" rel="noopener" class="btn btn-signal">
            Explore {{ project.name }} <ArrowIcon class="btn-arrow" />
          </a>
          <NuxtLink to="/work" class="caps inline-flex items-center gap-2 no-underline hover:underline">
            Back to all projects <ArrowIcon />
          </NuxtLink>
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

const srcset = project.image.srcset?.map((s) => `${s.src} ${s.width}w`).join(', ')

usePageSeo({
  title: project.seo.title,
  fullTitle: true,
  description: project.seo.description,
  image: project.share.src,
  imageAlt: project.share.alt,
  imageWidth: project.share.width,
  imageHeight: project.share.height,
})

// Structured data: this case study, its breadcrumb trail and the product it
// describes, linked to the site-wide Person (app.vue) by @id.
const origin = useSiteOrigin()
if (origin) {
  const pageUrl = `${origin}/projects/${project.slug}`
  const person = { '@id': `${origin}/#person` }
  useHead({
    script: [{
      type: 'application/ld+json',
      key: 'ld-project',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: project.seo.title,
            description: project.seo.description,
            inLanguage: 'en',
            breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
            about: { '@id': `${pageUrl}#software` },
            author: person,
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: origin + project.share.src,
              width: project.share.width,
              height: project.share.height,
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${pageUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Work', item: `${origin}/work` },
              { '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
            ],
          },
          {
            '@type': 'SoftwareApplication',
            '@id': `${pageUrl}#software`,
            name: project.name,
            description: project.pitch,
            applicationCategory: 'BusinessApplication',
            applicationSubCategory: 'Event management',
            operatingSystem: 'Telegram, Web',
            url: project.links.secondary.href,
            sameAs: [project.links.primary.href],
            image: origin + project.share.src,
            screenshot: origin + project.image.src,
            author: person,
            creator: person,
          },
        ],
      }),
    }],
  })
}
</script>

<style scoped>
/* Hero */
.title {
  font-size: clamp(3.5rem, 1.6rem + 7vw, 6.5rem);
}
.title-mark {
  display: inline-block;
  width: 0.14em;
  height: 0.14em;
  margin-left: 0.08em;
  vertical-align: 0.62em;
  background: var(--signal);
}
.pitch {
  max-width: 24em;
  font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.625rem);
  font-weight: 300;
  letter-spacing: -0.015em;
  line-height: 1.35;
  color: var(--on-ink-muted);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 0;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.meta li + li::before {
  content: "/";
  margin: 0 0.9rem;
  color: var(--on-ink-muted);
}
.phones {
  display: block;
  width: 100%;
  max-width: 640px;
  height: auto;
  margin-inline: auto;
}

/* Shared section rhythm on paper */
.section-title {
  font-size: clamp(2rem, 1.5rem + 2vw, 3.25rem);
  line-height: 1.05;
}
.split,
.flow,
.arch {
  border-bottom: 1px solid var(--line-paper);
}
.split {
  display: grid;
  gap: 2rem 4rem;
  padding: 4.5rem 0;
}
@media (min-width: 1024px) {
  .split { grid-template-columns: 1fr 1fr; padding: 6rem 0; }
  .split-body { padding-left: 4rem; border-left: 1px solid var(--line-paper); align-self: center; }
}
.point {
  position: relative;
  padding-left: 1.5rem;
  font-size: 1.0625rem;
}
.point::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 8px;
  height: 8px;
  background: var(--on-paper);
}

/* Flow: copy left, phones cropped by the section rule */
.flow {
  display: grid;
  gap: 2.5rem;
  padding-top: 4.5rem;
  overflow: hidden;
}
@media (min-width: 1024px) {
  .flow { grid-template-columns: 5fr 7fr; align-items: start; padding-top: 6rem; }
  .flow-copy { padding-bottom: 6rem; }
}
.flow-phones {
  height: clamp(18rem, 12rem + 22vw, 30rem);
  overflow: hidden;
}
.flow-phones img {
  display: block;
  width: 100%;
  max-width: 640px;
  height: auto;
  margin-inline: auto;
}

/* Architecture */
.arch { padding: 4.5rem 0; }
@media (min-width: 1024px) { .arch { padding: 6rem 0; } }
.arch-head {
  display: grid;
  gap: 3rem;
}
@media (min-width: 1024px) {
  .arch-head { grid-template-columns: 5fr 7fr; align-items: center; }
}
.diagram {
  display: grid;
  gap: 1.5rem;
  align-items: center;
}
@media (min-width: 640px) {
  .diagram { grid-template-columns: auto 1fr; }
}
.diagram-path {
  display: flex;
  align-items: center;
  gap: 2.25rem;
}
.node {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 0.25rem;
  min-width: 7.5rem;
  padding: 1.1rem 1.1rem 1rem;
  border: 1px solid var(--on-paper);
  text-align: center;
}
.node + .node::before {
  content: "";
  position: absolute;
  right: 100%;
  top: 50%;
  width: 2.25rem;
  height: 1px;
  background: var(--on-paper);
}
.node + .node::after {
  content: "";
  position: absolute;
  right: 100%;
  top: calc(50% - 3px);
  border: 3.5px solid transparent;
  border-left: 5px solid var(--on-paper);
  border-right: 0;
}
.node-api {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--on-ink);
}
.node-name { font-weight: 500; margin-top: 0.5rem; }
.chip {
  display: block;
  width: 48px;
  height: 48px;
}
.chip-sm { width: 32px; height: 32px; }
.node-role { font-size: 0.6875rem; opacity: 0.7; }
.diagram-stores {
  position: relative;
  display: grid;
  gap: 0.75rem;
  padding-left: 2.25rem;
}
.diagram-stores::before {
  content: "";
  position: absolute;
  left: 0;
  top: 1.2rem;
  bottom: 1.2rem;
  width: 1px;
  background: var(--on-paper);
}
.store {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
  border: 1px solid var(--line-paper);
  background: var(--paper-sunk);
}
.store::before {
  content: "";
  position: absolute;
  right: 100%;
  top: 50%;
  width: 2.25rem;
  height: 1px;
  background: var(--on-paper);
}
@media (max-width: 639px) {
  .diagram-path { gap: 1.25rem; }
  .node { min-width: 0; flex: 1; padding: 0.85rem 0.5rem; }
  .node + .node::before { width: 1.25rem; }
  .diagram-stores { padding-left: 0; grid-template-columns: repeat(3, 1fr); }
  .diagram-stores::before,
  .store::before { display: none; }
  .store { flex-direction: column; gap: 0.4rem; padding: 0.6rem 0.25rem; font-size: 0.8125rem; text-align: center; }
  .chip { width: 40px; height: 40px; }
  .chip-sm { width: 28px; height: 28px; }
}

.highlights {
  display: grid;
  gap: 0 3rem;
  margin-top: 4rem;
  border-top: 1px solid var(--on-paper);
}
@media (min-width: 768px) { .highlights { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1100px) { .highlights { grid-template-columns: repeat(3, 1fr); } }
.highlight {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--line-paper);
}
.highlight-title {
  font-size: 1.1875rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

/* Stack row */
.stack { padding: 3rem 0 5rem; }
.stack-row {
  display: flex;
  flex-wrap: wrap;
  margin-top: 1.25rem;
  border-top: 1px solid var(--line-paper);
  border-bottom: 1px solid var(--line-paper);
}
.stack-row li {
  flex: 1 0 auto;
  padding: 1rem 1.25rem;
  font-size: 1.0625rem;
  text-align: center;
}
.stack-row li + li { border-left: 1px solid var(--line-paper); }

/* Stack image band */
.stack-band {
  display: grid;
  gap: 3rem;
  align-items: center;
}
@media (min-width: 1024px) {
  .stack-band { grid-template-columns: 5fr 7fr; }
}
.stack-image {
  display: block;
  width: 100%;
  max-width: 440px;
  height: auto;
  margin-inline: auto;
}

/* Close */
.close-title {
  max-width: 18em;
  font-size: clamp(2.25rem, 1.5rem + 3vw, 4rem);
  line-height: 1.04;
}
.close-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem 2.5rem;
}
</style>
