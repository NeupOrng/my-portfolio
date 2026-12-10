<template>
  <footer class="on-ink border-t hairline">
    <div class="mx-auto max-w-site px-5 pb-24 pt-14 md:px-10 md:pb-20 md:pt-16">
      <div class="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-x-10">
        <div class="col-span-2 md:col-span-5">
          <Wordmark />
          <p class="mt-5 max-w-xs leading-relaxed text-muted">{{ profile.headline }}.</p>
        </div>
        <nav class="md:col-span-3 md:col-start-7" aria-labelledby="footer-pages">
          <h2 id="footer-pages" class="caps text-muted">Pages</h2>
          <ul class="footer-list">
            <li v-for="item in nav" :key="item.to">
              <NuxtLink :to="item.to" class="footer-link">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
        <div class="md:col-span-3">
          <h2 id="footer-elsewhere" class="caps text-muted">Elsewhere</h2>
          <ul class="footer-list" aria-labelledby="footer-elsewhere">
            <li v-for="link in [links.telegram, links.whatsapp, links.linkedin, links.github]" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener" class="footer-link inline-flex items-center gap-2">
                {{ link.label }} <ArrowIcon class="text-sm text-muted" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-base hairline">
        <p>© {{ year }} Orng Neup</p>
        <p>Designed and built by the same hands.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { links, nav, profile } from '~/data/site'
const year = new Date().getFullYear()
</script>

<style scoped>
.footer-list {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
.footer-link {
  color: var(--on-ink);
  text-decoration: none;
  font-size: 1.0625rem;
  line-height: 1.3;
  text-underline-offset: 0.2em;
}
.footer-link:hover { text-decoration: underline; }
.footer-link:focus-visible { outline: 2px solid var(--signal); outline-offset: 3px; }
.footer-base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  margin-top: 3.5rem;
  padding-top: 1.5rem;
  border-top-width: 1px;
  font-size: 0.875rem;
  color: var(--on-ink-muted);
}
</style>
