import { FaAmazon, FaShoppingCart, FaEbay, FaEtsy, FaTiktok, FaStore, FaShieldAlt, FaChartLine, FaBoxOpen } from 'react-icons/fa'

// service.icon from the admin panel is a plain string; the UI needs the matching React icon component.
export const SERVICE_ICONS = {
  amazon: FaAmazon,
  walmart: FaShoppingCart,
  ebay: FaEbay,
  etsy: FaEtsy,
  tiktok: FaTiktok,
  store: FaStore,
  shield: FaShieldAlt,
  scale: FaChartLine,
  box: FaBoxOpen,
}

export const iconFor = (name) => (typeof name === 'function' ? name : SERVICE_ICONS[name] || FaBoxOpen)
