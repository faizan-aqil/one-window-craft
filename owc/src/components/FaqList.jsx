import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import { useSite } from '../context/SiteContext.jsx'

export default function FaqList() {
  const { faqs } = useSite()
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f, i) => (
        <div key={f.q} className="card overflow-hidden" data-reveal>
          <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-navy" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {f.q}
            <FaChevronDown className={`shrink-0 text-xs text-brand transition ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && <p className="m-0 px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>}
        </div>
      ))}
    </div>
  )
}
