<template>
  <div class="on-paper">
    <!-- Intro -->
    <section class="intro mx-auto max-w-site px-5 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
      <svg class="intro-art" viewBox="0 0 420 300" aria-hidden="true" focusable="false">
        <path d="M20 300 A 400 400 0 0 1 420 20" fill="none" stroke="currentColor" stroke-width="1" />
        <line x1="300" y1="0" x2="300" y2="190" stroke="currentColor" stroke-width="1" />
        <line x1="190" y1="88" x2="420" y2="88" stroke="currentColor" stroke-width="1" />
        <rect x="356" y="81" width="14" height="14" class="intro-art-mark" />
      </svg>
      <h1 class="display text-[clamp(3rem,1.6rem+5vw,5.5rem)]">
        Work &amp;<br>side projects<span class="title-mark" aria-hidden="true" />
      </h1>
      <p class="lede mt-8 max-w-[34em] text-muted">
        Products I’ve built on my own, payments and wallets I’ve built at work, and the developer community I help run in Cambodia.
      </p>
    </section>

    <div class="mx-auto max-w-site px-5 pb-24 md:px-10 md:pb-32">
      <!-- Experience -->
      <section aria-labelledby="experience-title">
        <div class="section-head">
          <h2 id="experience-title" class="section-title"><span class="dash" aria-hidden="true" />Professional experience</h2>
          <a :href="links.linkedin.href" target="_blank" rel="noopener" class="head-link">
            Full history on LinkedIn <ArrowIcon />
          </a>
        </div>
        <ol class="timeline">
          <li v-for="(item, i) in experience" :key="i" class="role" :class="{ pending: item.pending }">
            <p class="role-period mono text-sm">{{ item.period }}</p>
            <div>
              <h3 class="role-title">
                {{ item.role }}
                <span v-if="item.pending" class="mono ml-2 align-middle text-xs tracking-normal">[pending]</span>
              </h3>
              <p class="role-org">{{ item.org }}</p>
            </div>
            <div class="role-body">
              <p>{{ item.summary }}</p>
              <details v-if="item.highlights?.length || item.stack.length" class="role-more">
                <summary class="caps">Details</summary>
                <ul v-if="item.highlights?.length" class="mt-4 space-y-2">
                  <li v-for="point in item.highlights" :key="point" class="highlight">{{ point }}</li>
                </ul>
                <ul v-if="item.stack.length" class="mono mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <li v-for="tech in item.stack" :key="tech">{{ tech }}</li>
                </ul>
              </details>
            </div>
          </li>
        </ol>
      </section>

      <!-- Projects -->
      <section class="mt-20 md:mt-24" aria-labelledby="projects-title">
        <div class="section-head">
          <h2 id="projects-title" class="section-title">
            <span class="dash" aria-hidden="true" />{{ projects.length === 1 ? 'Published project' : 'Published projects' }}
          </h2>
        </div>
        <article v-for="project in projects" :key="project.slug" class="project-card">
          <NuxtLink :to="`/projects/${project.slug}`" class="project-art">
            <img v-ghost
              :src="project.card.banner.src"
              :alt="project.card.banner.alt"
              :width="project.card.banner.width"
              :height="project.card.banner.height"
              class="project-banner"
              loading="lazy"
              decoding="async"
            >
            <img v-ghost
              :src="project.card.panel.src"
              :alt="project.card.panel.alt"
              :width="project.card.panel.width"
              :height="project.card.panel.height"
              class="project-panel"
              loading="lazy"
              decoding="async"
            >
          </NuxtLink>
          <div class="project-main">
            <h3 class="project-name">
              <NuxtLink :to="`/projects/${project.slug}`" class="no-underline hover:underline">{{ project.name }}</NuxtLink>
            </h3>
            <p class="project-subtitle">{{ project.card.subtitle }}</p>
            <p class="mt-4 max-w-[40ch] text-muted">{{ project.card.body }}</p>
            <ul class="tags mono">
              <li v-for="tag in project.card.tags" :key="tag">{{ tag }}</li>
            </ul>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink :to="`/projects/${project.slug}`" class="btn btn-signal">
                Explore project <ArrowIcon class="btn-arrow" />
              </NuxtLink>
              <a :href="project.links.primary.href" target="_blank" rel="noopener" class="btn btn-line">
                {{ project.links.primary.label }} <ArrowIcon class="btn-arrow" />
              </a>
            </div>
          </div>
          <ul class="features" :aria-label="`What ${project.name} does`">
            <li v-for="feature in project.card.features" :key="feature.label" class="feature">
              <span class="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <template v-if="feature.icon === 'calendar'">
                    <rect x="3.5" y="5" width="17" height="15" /><path d="M3.5 10h17M8 3v4M16 3v4" />
                  </template>
                  <template v-else-if="feature.icon === 'qr'">
                    <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" /><rect x="8" y="8" width="3" height="3" /><rect x="13" y="8" width="3" height="3" /><rect x="8" y="13" width="3" height="3" /><path d="M13 13h3v3" />
                  </template>
                  <template v-else-if="feature.icon === 'people'">
                    <circle cx="12" cy="8" r="3" /><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="5" cy="10" r="2" /><circle cx="19" cy="10" r="2" /><path d="M2 18c0-2 1.3-3.5 3-3.5M22 18c0-2-1.3-3.5-3-3.5" />
                  </template>
                  <template v-else>
                    <path d="M21 4 3 11l6 2.5L18 7l-7 8 7 5 3-16Z" />
                  </template>
                </svg>
              </span>
              <span>{{ feature.label }}</span>
            </li>
          </ul>
        </article>
      </section>

      <!-- Community -->
      <section class="mt-20 md:mt-24" aria-labelledby="community-title">
        <div class="section-head">
          <h2 id="community-title" class="section-title"><span class="dash" aria-hidden="true" />Community</h2>
        </div>
        <article v-for="(item, i) in community" :key="i" class="community-card">
          <span class="community-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="56" height="56" fill="currentColor">
              <circle cx="24" cy="14" r="6" /><path d="M13 38c0-6.6 4.9-12 11-12s11 5.4 11 12Z" />
              <circle cx="10" cy="18" r="4.5" /><path d="M2 36c0-5 3.2-9 7.5-9 1.7 0 3.2.6 4.4 1.7A15 15 0 0 0 10.6 36Z" />
              <circle cx="38" cy="18" r="4.5" /><path d="M46 36c0-5-3.2-9-7.5-9-1.7 0-3.2.6-4.4 1.7A15 15 0 0 1 37.4 36Z" />
            </svg>
          </span>
          <div>
            <h3 class="project-name">{{ item.org }}</h3>
            <p class="project-subtitle">{{ item.role }} <span class="mono ml-2 text-sm text-muted">{{ item.period }}</span></p>
            <p class="mt-3 max-w-[52ch] text-muted">{{ item.summary }}</p>
            <ul v-if="item.highlights?.length" class="mt-4 max-w-[60ch] space-y-2 text-muted">
              <li v-for="point in item.highlights" :key="point" class="highlight">{{ point }}</li>
            </ul>
          </div>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { community, experience, links, projects, seo } from '~/data/site'

usePageSeo({ title: 'Work', description: seo.pages.work })
</script>

<style scoped>
/* Intro */
.intro { position: relative; overflow: hidden; }
.intro-art {
  display: none;
  position: absolute;
  top: 2rem;
  right: 0;
  width: min(36vw, 420px);
  color: var(--line-paper);
  pointer-events: none;
}
.intro-art-mark { fill: var(--signal); }
@media (min-width: 900px) { .intro-art { display: block; } }
.title-mark {
  display: inline-block;
  width: 0.16em;
  height: 0.16em;
  margin-left: 0.12em;
  background: var(--signal);
  vertical-align: 0.1em;
}

/* Section heads: a lime dash, then the title */
.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--line-paper);
}
.section-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: clamp(1.5rem, 1.2rem + 1vw, 2rem);
  font-weight: 500;
  letter-spacing: -0.02em;
}
.dash {
  display: inline-block;
  width: 1.1rem;
  height: 0.3rem;
  background: var(--signal);
  flex: none;
}
.head-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--on-paper-muted);
  font-size: 0.9375rem;
  text-decoration: none;
}
.head-link:hover { color: var(--on-paper); text-decoration: underline; }

/* Experience timeline */
.timeline { position: relative; }
.role {
  position: relative;
  display: grid;
  gap: 0.5rem 2.5rem;
  padding: 1.75rem 0 1.75rem 2.25rem;
  border-bottom: 1px solid var(--line-paper);
}
.role::before { /* the rail */
  content: "";
  position: absolute;
  left: 0.3rem;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--line-paper);
}
.role::after { /* the dot */
  content: "";
  position: absolute;
  left: 0;
  top: 2.05rem;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
  background: var(--signal);
  box-shadow: 0 0 0 1px var(--on-paper);
}
@media (min-width: 900px) {
  .role { grid-template-columns: 11rem 1fr 1.15fr; }
}
.role-period { color: var(--on-paper-muted); }
.role-title {
  font-size: clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.role-org { margin-top: 0.25rem; color: var(--on-paper-muted); }
.role-body { max-width: 46ch; }
.role.pending { color: var(--on-paper-muted); }
.role-more { margin-top: 0.75rem; color: var(--on-paper-muted); }
.role-more summary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  cursor: pointer;
  list-style: none;
}
.role-more summary::-webkit-details-marker { display: none; }
.role-more summary::after { content: "+"; font-size: 1rem; line-height: 1; }
.role-more[open] summary::after { content: "−"; }
.role-more summary:hover { color: var(--on-paper); }
.highlight { position: relative; padding-left: 1.1rem; }
.highlight::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 5px;
  height: 5px;
  background: var(--on-paper);
}

/* Project card. Phones and tablets: the banner across the top, then text
   and features. Desktop: three columns, with the 6:5 panel art at the left. */
.project-card {
  display: grid;
  margin-top: 2rem;
  border: 1px solid var(--line-paper);
}
@media (min-width: 720px) {
  .project-card { grid-template-columns: 1.3fr 1fr; }
  .project-art { grid-column: 1 / -1; }
}
.project-art {
  position: relative;
  display: block;
  overflow: hidden;
  border-bottom: 1px solid var(--line-paper);
}
.project-banner {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 400ms var(--ease-out);
}
.project-art:hover .project-banner { transform: scale(1.015); }
.project-panel { display: none; }
@media (min-width: 1200px) {
  .project-card { grid-template-columns: 1fr 1.15fr 0.85fr; }
  .project-art {
    grid-column: auto;
    min-height: 22rem;
    border-bottom: 0;
    border-right: 1px solid var(--line-paper);
  }
  .project-banner { display: none; }
  .project-panel {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 400ms var(--ease-out);
  }
  .project-art:hover .project-panel { transform: scale(1.02); }
}
.project-main { padding: 2rem; }
.project-name {
  font-size: clamp(1.75rem, 1.4rem + 1vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.1;
}
.project-subtitle { margin-top: 0.4rem; font-size: 1.0625rem; font-weight: 500; }
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;
}
.tags li {
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--line-paper);
  font-size: 0.75rem;
}
.features {
  display: grid;
  gap: 1.25rem;
  align-content: center;
  padding: 2rem;
  border-top: 1px solid var(--line-paper);
}
@media (min-width: 720px) {
  .features { border-top: 0; border-left: 1px solid var(--line-paper); }
}
.feature { display: flex; align-items: center; gap: 1rem; }
.feature-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
  background: var(--paper-sunk);
}

/* Community card */
.community-card {
  display: grid;
  gap: 1.5rem 2rem;
  margin-top: 2rem;
  padding: 1.5rem;
  border: 1px solid var(--line-paper);
}
@media (min-width: 720px) {
  .community-card { grid-template-columns: 9rem 1fr; align-items: start; }
}
.community-icon {
  display: grid;
  place-items: center;
  width: 9rem;
  height: 7rem;
  background: var(--paper-sunk);
}

@media (prefers-reduced-motion: reduce) {
  .project-banner, .project-panel { transition: none; }
  .project-art:hover .project-banner, .project-art:hover .project-panel { transform: none; }
}
</style>
