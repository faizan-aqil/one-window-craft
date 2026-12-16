import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { useSite } from '../context/SiteContext.jsx'

export default function CtaBanner({ title, text, buttonLabel, buttonHref }) {
  const { home } = useSite()
  const cta = home?.ctaBanner

  const finalTitle = title || cta?.title || 'Ready to Transform Your Business?'
  const finalText = text || cta?.subtitle || 'Let’s build, automate and grow together.'
  const finalLabel = buttonLabel || cta?.buttonLabel || 'Book a Free Call'
  const finalHref = buttonHref || cta?.buttonHref || '/contact'

  return (
    <section className="mx-auto mb-6 max-w-[1320px] px-4 max-md:px-[4%]" data-reveal>
      <div className="relative flex flex-wrap items-center gap-7 overflow-hidden rounded-[17px] bg-gradient-to-r from-[#ff8a00] to-[#ff7100] px-[7%] py-7 text-white max-md:gap-4">
        <div className="border-r border-white/50 pr-7 text-5xl max-md:pr-4 max-md:text-4xl">↗</div>
        <div>
          <h2 className="m-0 mb-1 text-[23px] font-extrabold max-md:text-lg">{finalTitle}</h2>
          <p className="m-0 text-[13px]">{finalText}</p>
        </div>
        <Link to={finalHref} className="btn btn-white relative z-[1] ml-auto whitespace-nowrap max-md:ml-0 max-md:mt-2 max-md:w-full">
          {finalLabel} <FaArrowRight className="text-xs" />
        </Link>
        <span className="pointer-events-none absolute -bottom-[150px] right-[20%] h-[190px] w-[330px] -rotate-[20deg] rounded-full border border-white/25" />
      </div>
    </section>
  )
}
