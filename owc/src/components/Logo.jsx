import { useState } from 'react'

// Put the client's logo.webp inside /public. Falls back to text if the file is missing.
export default function Logo({ className = 'h-[62px]', light = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        One Window <span className="text-brand">Craft</span>
      </span>
    )
  }
  return (
    <img
      src="/logo.webp"
      alt="One Window Craft logo"
      className={`block w-auto object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
