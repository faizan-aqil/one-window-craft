import ArtPanel from './ArtPanel.jsx'

export default function PageHero({ eyebrow, title, text, art, artIcon, children }) {
  return (
    <section className="hero-bg overflow-hidden">
      <div className={`mx-auto grid max-w-site items-center gap-6 px-[6%] py-14 max-md:py-10 ${art ? 'grid-cols-[1.1fr_1fr] max-md:grid-cols-1' : ''}`}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="m-0 max-w-3xl text-[clamp(32px,4.4vw,54px)] font-extrabold leading-[1.08] tracking-[-2px] text-navy">{title}</h1>
          {text && <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-muted">{text}</p>}
          {children}
        </div>
        {art && <ArtPanel variant={art} icon={artIcon} />}
      </div>
    </section>
  )
}
