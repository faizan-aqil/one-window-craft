import { FaChartBar, FaCogs, FaStore, FaSyncAlt, FaAmazon, FaEbay, FaShoppingCart } from 'react-icons/fa'

export default function HeroArt({ revenue = '$84.6k', growth = '+24.8%' }) {
  return (
    <div className="hero-art" aria-label="Marketplace analytics and automation illustration" data-hero-art>
      <div className="art-glow" />
      <div className="floating-card analytics-card"><FaChartBar className="mini-icon" /><b>Analytics</b><small>Clear insights</small></div>
      <div className="floating-card automation-card"><FaCogs className="mini-icon" /><b>Automation</b><small>Smarter workflows</small></div>
      <div className="floating-card innovation-card"><FaStore className="mini-icon" /><b>Store Setup</b><small>Ready to sell</small></div>
      <div className="cloud"><FaSyncAlt /></div>
      <div className="brand-badge badge-amazon"><FaAmazon /></div>
      <div className="brand-badge badge-walmart"><FaShoppingCart /></div>
      <div className="brand-badge badge-ebay"><FaEbay /></div>
      <div className="dashboard-window">
        <div className="window-top"><i /><i /><i /><span>Business overview</span></div>
        <div className="dashboard-content">
          <div className="dashboard-heading"><b>Performance overview</b><small>Monthly report</small></div>
          <div className="chart-stats">
            <div><small>Revenue</small><b>{revenue}</b></div>
            <div><small>Growth</small><b className="text-brand">{growth}</b></div>
          </div>
          <div className="chart">
            <div className="chart-grid" />
            <svg viewBox="0 0 420 150" preserveAspectRatio="none" role="img" aria-label="Upward performance chart">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#ff7900" /><stop offset="1" stopColor="#ff7900" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 122 C35 110 42 118 72 92 S120 103 148 75 S192 86 222 58 S265 76 294 45 S342 52 370 22 S400 30 420 8" fill="none" stroke="#ff7900" strokeWidth="5" strokeLinecap="round" />
              <path d="M0 122 C35 110 42 118 72 92 S120 103 148 75 S192 86 222 58 S265 76 294 45 S342 52 370 22 S400 30 420 8 L420 150 L0 150Z" fill="url(#area)" opacity=".16" />
            </svg>
          </div>
          <div className="bar-row">
            {[35, 52, 44, 69, 58, 84, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
      <div className="plant"><span className="leaf leaf-one" /><span className="leaf leaf-two" /><span className="leaf leaf-three" /><span className="pot" /></div>
      <div className="orange-swoosh" />
    </div>
  )
}
