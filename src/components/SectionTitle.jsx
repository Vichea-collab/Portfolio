function SectionTitle({ eyebrow, title, description, inverse = false }) {
  return (
    <div className={`section-heading${inverse ? ' section-heading-inverse' : ''}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}

export default SectionTitle
