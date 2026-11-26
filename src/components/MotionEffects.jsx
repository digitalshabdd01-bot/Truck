import {useEffect} from 'react'
import './MotionEffects.css'

const targets = '.pthl-metric, .careerValue, .careerLifeCopy, .contactIntro, .contactForm, .contactInfoCard, .jobCard, .tile'

export default function MotionEffects({page}) {
  useEffect(() => {
    const root = document.getElementById('main-content')
    if (!root || !('IntersectionObserver' in window) || !Element.prototype.animate) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nodes = [...root.querySelectorAll(targets)]
    const seen = new Set()
    const running = new Map()
    let observer

    function stop() {
      observer?.disconnect()
      running.forEach(animation => animation.cancel())
      running.clear()
    }

    function start() {
      stop()
      if (preference.matches) return
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return
          observer.unobserve(target)
          seen.add(target)
          if (target.contains(document.activeElement)) return
          const siblings = [...target.parentElement.children].filter(node => nodes.includes(node))
          const animation = target.animate([
            {opacity: 0, translate: '0 16px'},
            {opacity: 1, translate: '0 0'},
          ], {
            duration: 600,
            delay: Math.min(siblings.indexOf(target), 3) * 80,
            easing: 'cubic-bezier(.22, 1, .36, 1)',
            fill: 'backwards',
          })
          running.set(target, animation)
          animation.onfinish = animation.oncancel = () => running.delete(target)
        })
      }, {threshold: 0.08})
      nodes.filter(node => !seen.has(node)).forEach(node => observer.observe(node))
    }

    function revealFocused(event) {
      running.forEach((animation, node) => {
        if (node.contains(event.target)) animation.cancel()
      })
    }

    start()
    preference.addEventListener('change', start)
    root.addEventListener('focusin', revealFocused)
    return () => {
      stop()
      preference.removeEventListener('change', start)
      root.removeEventListener('focusin', revealFocused)
    }
  }, [page])

  return null
}
