import { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'
import { useSite } from '../context/SiteContext.jsx'

function MiniChart({ points }) {
  const w = 420, h = 150
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i / (points.length - 1)) * w} ${h - (p / 100) * (h - 16) - 8}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full" role="img" aria-label="Sales growth chart">
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ff7900" stopOpacity=".35" /><stop offset="1" stopColor="#ff7900" stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${w} ${h} L0 ${h}Z`} fill="url(#sg)" />
      <path d={d} fill="none" stroke="#ff7900" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function SuccessSlider() {
  const { successStories } = useSite()
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const first = useRef(true)
  const count = successStories.length
  const active = count ? i % count : 0
  const s = successStories[active]

  const go = (n) => setI((n + count) % count)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (prefersReducedMotion()) return
    gsap.fromTo(ref.current.querySelectorAll('[data-slide]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out' })
  }, [active])

  useEffect(() => {
    if (count < 2 || prefersReducedMotion()) return
    const t = setInterval(() => setI((v) => (v + 1) % count), 7000)
    return () => clearInterval(t)
  }, [count])

  return (
    <div ref={ref} className="grid grid-cols-[1.1fr_1fr] items-center gap-10 max-md:grid-cols-1">
      <div>
        <span data-slide className="inline-block rounded-full bg-[#fff1e2] px-3 py-1 text-[11px] font-extrabold text-brand">{s.platform}</span>
        <h3 data-slide className="my-3 text-[28px] font-extrabold leading-tight tracking-tight text-navy max-md:text-2xl">{s.title}</h3>
        <p data-slide className="mb-6 mt-0 max-w-lg text-sm leading-relaxed text-muted">{s.text}</p>
        <div data-slide className="grid grid-cols-3 gap-3">
          {[['Starting capital', s.capital], ['Total sales', s.sales], ['Timeframe', s.time]].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-line bg-white p-3">
              <b className="block text-lg font-extrabold text-navy max-md:text-base">{v}</b>
              <small className="text-[10px] text-muted">{l}</small>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button onClick={() => go(i - 1)} aria-label="Previous story" className="grid h-10 w-10 place-items-center rounded-full border border-line text-navy transition hover:bg-brand hover:text-white"><FaChevronLeft /></button>
          <button onClick={() => go(i + 1)} aria-label="Next story" className="grid h-10 w-10 place-items-center rounded-full border border-line text-navy transition hover:bg-brand hover:text-white"><FaChevronRight /></button>
          <div className="ml-2 flex gap-2">
            {successStories.map((_, n) => <button key={n} onClick={() => setI(n)} aria-label={`Story ${n + 1}`} className={`h-2 rounded-full transition-all ${n === active ? 'w-6 bg-brand' : 'w-2 bg-[#c5d3ea]'}`} />)}
          </div>
        </div>
      </div>
      <div data-slide className="card p-5">
        <div className="mb-3 flex items-center justify-between text-xs"><b className="text-navy">Sales growth</b><span className="font-extrabold text-brand">{s.time}</span></div>
        <div className="h-[190px]"><MiniChart points={s.points} /></div>
      </div>
    </div>
  )
}
