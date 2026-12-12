// Sections fade in as they scroll into view. Without JS, or with reduced motion, everything is just shown.
const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (!quiet && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion')
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
}
