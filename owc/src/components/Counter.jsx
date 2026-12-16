import { useEffect, useRef } from 'react'
import Odometer from 'odometer'
import 'odometer/themes/odometer-theme-minimal.css'

// Odometer number that rolls up when scrolled into view.
export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const od = new Odometer({ el, value: 0, format: 'd', theme: 'minimal', duration: 1800 })
    if (!('IntersectionObserver' in window)) { od.update(value); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { od.update(value); io.disconnect() }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <span className="inline-flex items-baseline">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  )
}
