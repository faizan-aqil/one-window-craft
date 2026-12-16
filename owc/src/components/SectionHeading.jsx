export default function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2' }) {
  return (
    <div className="text-center" data-reveal>
      {eyebrow && <p className="eyebrow !mb-1.5">{eyebrow}</p>}
      <Tag className="section-title">{title}</Tag>
      <span className="heading-line" />
      {intro && <p className="mx-auto mt-3 max-w-xl text-[13px] text-muted">{intro}</p>}
    </div>
  )
}
