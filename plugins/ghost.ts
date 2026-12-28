// v-ghost: while an image is still on its way, its box shows a soft shimmer
// (styled by img[data-ghost] in main.css); once it arrives, it fades in.
// The attribute is rendered on the server too, so prerendered pages show the
// placeholder before hydration; an image that already loaded loses it at once.
import type { Directive } from 'vue'

const settle = (el: HTMLImageElement) => {
  if (!el.hasAttribute('data-ghost')) return
  el.removeAttribute('data-ghost')
  el.setAttribute('data-ghost-in', '')
  el.addEventListener('animationend', () => el.removeAttribute('data-ghost-in'), { once: true })
}

const ghost: Directive<HTMLImageElement> = {
  getSSRProps: () => ({ 'data-ghost': '' }),
  mounted(el) {
    if (el.complete && el.naturalWidth > 0) {
      el.removeAttribute('data-ghost')
      return
    }
    el.setAttribute('data-ghost', '')
    el.addEventListener('load', () => settle(el), { once: true })
    // A broken image should not shimmer forever.
    el.addEventListener('error', () => el.removeAttribute('data-ghost'), { once: true })
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('ghost', ghost)
})
