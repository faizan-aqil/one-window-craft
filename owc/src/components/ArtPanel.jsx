import { useLayoutEffect, useRef } from 'react'
import {
  FaStore, FaAmazon, FaEbay, FaCheckCircle, FaCogs, FaShieldAlt, FaChartLine, FaUsers,
  FaNewspaper, FaHeadset, FaProjectDiagram, FaBoxOpen, FaBolt, FaSyncAlt, FaStar, FaSearch,
  FaEnvelope, FaLightbulb, FaTags, FaClock, FaThumbsUp,
} from 'react-icons/fa'
import { gsap, prefersReducedMotion } from '../lib/gsap.js'

const variants = {
  store:      { icon: FaStore, title: 'Your store is live', value: 'Approved & selling', chips: [[FaAmazon, 'Amazon'], [FaEbay, 'eBay'], [FaCheckCircle, 'Approved']] },
  process:    { icon: FaProjectDiagram, title: '4 simple steps', value: 'Discover to growth', chips: [[FaSearch, 'Discover'], [FaCogs, 'Automate'], [FaChartLine, 'Grow']] },
  automation: { icon: FaCogs, title: 'Workflows running', value: 'Zero manual work', chips: [[FaSyncAlt, 'Synced'], [FaBolt, 'Faster'], [FaCheckCircle, 'On time']] },
  shield:     { icon: FaShieldAlt, title: 'Account restored', value: 'Back in business', chips: [[FaCheckCircle, 'Appeal sent'], [FaClock, 'Fast follow-up'], [FaThumbsUp, 'Reinstated']] },
  sell:       { icon: FaBoxOpen, title: 'Products selling', value: 'Listings optimised', chips: [[FaTags, 'Priced'], [FaStar, 'Top rated'], [FaChartLine, 'Growing']] },
  growth:     { icon: FaChartLine, title: 'Sales up 24.8%', value: 'This month', chips: [[FaAmazon, 'Amazon'], [FaStar, 'Results'], [FaCheckCircle, 'Verified']] },
  team:       { icon: FaUsers, title: 'One team', value: 'One window', chips: [[FaLightbulb, 'Ideas'], [FaCogs, 'Build'], [FaChartLine, 'Grow']] },
  blog:       { icon: FaNewspaper, title: 'Fresh insights', value: 'For sellers', chips: [[FaLightbulb, 'Tips'], [FaShieldAlt, 'Account health'], [FaChartLine, 'Growth']] },
  contact:    { icon: FaHeadset, title: 'Talk to us', value: 'Reply within 24 hours', chips: [[FaEnvelope, 'Email'], [FaClock, 'Fast reply'], [FaCheckCircle, 'Free call']] },
}

const chipPos = ['left-0 top-[12%]', 'right-0 top-[42%]', 'left-[6%] bottom-[4%]']

export default function ArtPanel({ variant = 'store', icon }) {
  const v = variants[variant] || variants.store
  const Main = icon || v.icon
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-main]', { x: 60, opacity: 0, duration: 0.9, ease: 'power3.out' })
      gsap.from('[data-chip]', { scale: 0.6, opacity: 0, duration: 0.55, stagger: 0.12, delay: 0.5, ease: 'back.out(1.6)' })
      gsap.to('[data-chip]', { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4, delay: 1.2 })
    }, ref)
    return () => ctx.revert()
  }, [variant])

  return (
    <div ref={ref} className="relative isolate flex h-[270px] items-center justify-center md:h-[330px]" aria-hidden="true">
      <div className="art-glow" />
      <div data-main className="relative z-[1] w-[68%] overflow-hidden rounded-[18px] border-8 border-[#dce7fb] bg-white shadow-[0_28px_55px_#153a7830] [transform:perspective(900px)_rotateY(-9deg)_rotateX(3deg)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-[#e8edf6] bg-[#f7f9fd] px-3">
          <i className="h-1.5 w-1.5 rounded-full bg-[#b9c7dd]" /><i className="h-1.5 w-1.5 rounded-full bg-[#b9c7dd]" /><i className="h-1.5 w-1.5 rounded-full bg-[#b9c7dd]" />
        </div>
        <div className="p-4 md:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-xl text-white md:h-14 md:w-14 md:text-2xl"><Main /></span>
            <div><b className="block text-[13px] text-navy">{v.title}</b><small className="text-[10px] text-muted">{v.value}</small></div>
          </div>
          <div className="mt-4 space-y-2"><i className="block h-2 w-full rounded bg-[#edf1f7]" /><i className="block h-2 w-4/5 rounded bg-[#edf1f7]" /></div>
          <div className="mt-4 flex h-12 items-end gap-2">
            {[35, 55, 45, 70, 60, 85, 100].map((h, i) => <i key={i} className="block flex-1 rounded-t bg-gradient-to-b from-[#ff9b38] to-brand" style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
      {v.chips.map(([Icon, text], i) => (
        <div key={text} data-chip className={`absolute z-[3] flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-[0_12px_30px_#173b7920] max-md:px-2 max-md:py-1.5 ${chipPos[i]}`}>
          <Icon className="text-base text-brand" /><b className="text-[10px] text-navy md:text-[11px]">{text}</b>
        </div>
      ))}
      <div className="orange-swoosh !right-[-8%] !h-[110px] !w-[30%]" />
    </div>
  )
}
