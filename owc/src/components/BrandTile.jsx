import { FaEtsy } from 'react-icons/fa'
import { SiTiktok } from 'react-icons/si'

// Walmart "spark" — 6 rounded petals rotated around the centre (no icon pack ships it)
function WalmartSpark({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="#ffc220">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <rect key={r} x="45" y="6" width="10" height="34" rx="5" transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
    </svg>
  )
}

// Same look as the supplied Amazon / eBay tiles: a glossy rounded square with thick edge.
const faces = {
  walmart: { cls: 'tile-walmart', art: <WalmartSpark className="h-[62%] w-[62%] drop-shadow-[0_3px_3px_#00000040]" /> },
  etsy: { cls: 'tile-etsy', art: <FaEtsy className="text-[58px] text-white drop-shadow-[0_3px_3px_#00000040]" /> },
  tiktok: { cls: 'tile-tiktok', art: <SiTiktok className="text-[54px] text-white [filter:drop-shadow(3px_3px_0_#fe2c55)_drop-shadow(-3px_-3px_0_#25f4ee)]" /> },
}

const images = { amazon: '/brands/amazon.png', ebay: '/brands/ebay.png' }

export default function BrandTile({ brand, alt }) {
  if (images[brand]) {
    return <img src={images[brand]} alt={alt || brand} width="306" height="306" draggable="false" className="brand-img" />
  }
  const f = faces[brand]
  if (!f) return null
  return (
    <span className={`brand-tile ${f.cls}`} role="img" aria-label={alt || brand}>
      {f.art}
    </span>
  )
}

export const hasBrand = (b) => Boolean(images[b] || faces[b])
