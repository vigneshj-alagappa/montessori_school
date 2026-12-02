import { useEffect } from 'react'

// Grids whose items appear one after another, instead of the whole grid at once
const GROUPS = [
  '.programs', '.facility-tiles', '.areas', '.gal', '.video-grid', '.approach-list', '.pillars',
  '.highlights', '.life-grid', '.reviews', '.gallery-strip', '.leader-list'
].join(',')

/* Fades and slides page content into view as it is scrolled to.
   Uses a data attribute (not a class) so React re-renders never undo it. Content is visible
   if this never runs (no JavaScript, or the visitor has asked for reduced motion). */
export function useScrollReveal(page) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const blocks = [...document.querySelectorAll('main section:not(.hero, .page-hero) > *')]
    const items = []
    for (const el of blocks) {
      if (el.matches(GROUPS)) {
        ;[...el.children].forEach((child, i) => {
          child.style.setProperty('--reveal-delay', `${(i % 4) * 90}ms`)
          items.push(child)
        })
      } else {
        items.push(el)
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.dataset.reveal = 'shown'
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 })

    for (const el of items) {
      el.dataset.reveal = 'hidden'
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [page])
}
