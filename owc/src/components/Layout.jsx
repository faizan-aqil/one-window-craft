import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { prefersReducedMotion } from '../lib/gsap.js'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef(null)

  // scroll to top (or to #hash) on route change
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  // Scroll reveal for [data-reveal] items and [data-stagger] groups.
  // Uses IntersectionObserver + CSS (see .rv in index.css) so content can never stay hidden.
  useLayoutEffect(() => {
    const root = mainRef.current
    if (!root || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const els = [...root.querySelectorAll('[data-reveal], [data-stagger]')]
    const timers = []

    els.forEach((el) => {
      el.classList.add('rv')
      if (el.hasAttribute('data-stagger')) [...el.children].forEach((c, i) => c.style.setProperty('--i', i))
      if (el.dataset.delay) el.style.setProperty('--d', `${el.dataset.delay}s`)
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target
          el.classList.add('in')
          io.unobserve(el)
          // clean up afterwards so hover transitions on cards behave normally
          timers.push(setTimeout(() => {
            el.classList.remove('rv', 'in')
            el.style.removeProperty('--d')
            ;[...el.children].forEach((c) => c.style.removeProperty('--i'))
          }, 1800))
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    )
    els.forEach((el) => io.observe(el))

    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
      els.forEach((el) => el.classList.remove('rv', 'in'))
    }
  }, [pathname])

  // Card tilt + glow that follows the mouse (desktop only). Cards opt in with data-tilt.
  useEffect(() => {
    const root = mainRef.current
    if (!root || prefersReducedMotion()) return
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const el = e.target.closest?.('[data-tilt]')
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--try', `${((px - 0.5) * 8).toFixed(2)}deg`)
      el.style.setProperty('--trx', `${((0.5 - py) * 8).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    }
    const onOut = (e) => {
      const el = e.target.closest?.('[data-tilt]')
      if (!el || el.contains(e.relatedTarget)) return
      el.style.setProperty('--try', '0deg')
      el.style.setProperty('--trx', '0deg')
    }
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerout', onOut)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerout', onOut)
    }
  }, [])

  return (
    <>
      <Header />
      <main ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
