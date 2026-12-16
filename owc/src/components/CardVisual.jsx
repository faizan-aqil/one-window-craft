import { useEffect, useRef } from 'react'
import { FaStar, FaBoxOpen } from 'react-icons/fa'
import BrandTile, { hasBrand } from './BrandTile.jsx'

const bg = {
  sky: 'linear-gradient(135deg,#eaf1ff,#c3d6ff)',
  peach: 'linear-gradient(135deg,#fff3e6,#ffd0a1)',
  mint: 'linear-gradient(135deg,#e8f8f1,#bfe8d6)',
  lilac: 'linear-gradient(135deg,#f1ecff,#d6c9ff)',
  slate: 'linear-gradient(135deg,#f0f4fa,#cbd7e9)',
}

/**
 * brand  -> optional: 'amazon' | 'ebay' | 'walmart' | 'etsy' | 'tiktok' (3D brand tile instead of the line icon)
 * delay  -> optional entrance delay in seconds (used for staggering sibling cards)
 */
export default function CardVisual({ icon: Icon, brand, tone = 'sky', label, delay = 0, className = 'h-[170px]' }) {
  const ref = useRef(null)
  const useBrand = hasBrand(brand)

  // play the pop-in when the visual scrolls into view
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // mouse-follow 3D tilt
  const onMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 26}deg`)
    el.style.setProperty('--rx', `${-y * 22}deg`)
    el.style.setProperty('--tx', `${x * 10}px`)
    el.style.setProperty('--ty', `${y * 8}px`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    ;['--ry', '--rx', '--tx', '--ty'].forEach((k) => el.style.removeProperty(k))
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`card-vis group/vis relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: bg[tone] || bg.sky, '--delay': `${delay}s` }}
    >
      <span className="card-vis-dots absolute inset-0 opacity-60 [background-image:radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
      <span className="card-vis-glow" />
      <span className="card-vis-shine" />

      {label && <b className="card-vis-label absolute left-4 top-4 z-[2] rounded-full bg-white/90 px-3 py-1 text-[11px] text-navy shadow-sm">{label}</b>}
      <span className="card-vis-rating absolute right-4 top-4 z-[2] flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-navy shadow-[0_8px_18px_#173b7920]">
        <FaStar className="star text-brand" /> 4.9
      </span>

      <span className="card-vis-shadow absolute bottom-6 h-4 w-3/4 -skew-x-[25deg] rounded bg-[#263d61] shadow-[0_8px_10px_#10295730]" />

      <span className="tile-float relative z-[1] mb-5">
        <span className="tile-tilt block">
          {useBrand ? (
            <BrandTile brand={brand} alt={label} />
          ) : (
            <span className="block text-[68px] text-navy drop-shadow-[0_10px_5px_#142f5825]"><Icon aria-hidden="true" /></span>
          )}
        </span>
      </span>

      <span className="card-vis-orders absolute bottom-2.5 left-4 z-[2] flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-navy shadow-[0_8px_18px_#173b7920]">
        <span className="live-dot" /> <FaBoxOpen className="text-brand" /> +128 orders
      </span>
    </div>
  )
}
