import { FaAmazon, FaEbay, FaEtsy, FaTiktok, FaShoppingCart } from 'react-icons/fa'
import { useSite } from '../context/SiteContext.jsx'

const brands = [
  { name: 'Amazon', icon: FaAmazon }, { name: 'Walmart', icon: FaShoppingCart }, { name: 'eBay', icon: FaEbay },
  { name: 'Etsy', icon: FaEtsy }, { name: 'TikTok Shop', icon: FaTiktok },
]

export default function Marquee() {
  const { marketplaces } = useSite()
  const iconFor = { Amazon: FaAmazon, Walmart: FaShoppingCart, eBay: FaEbay, Etsy: FaEtsy, 'TikTok Shop': FaTiktok }
  const brands = marketplaces.map((name) => ({ name, icon: iconFor[name] || FaShoppingCart }))
  const row = [...brands, ...brands, ...brands]
  return (
    <section className="marquee overflow-hidden border-y border-[#edf1f8] bg-[#f7f9fd] py-5" aria-label="Supported marketplaces">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-14 pr-14" aria-hidden={k === 1}>
            {row.map((b, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-2.5 whitespace-nowrap text-lg font-extrabold text-[#53617b]">
                <b.icon className="text-2xl text-navy" /> {b.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
