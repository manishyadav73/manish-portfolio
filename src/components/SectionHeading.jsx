export default function SectionHeading({ label, title, description }) {
  return (
    <header className="sec-head grid12">
      <p className="sec-head__label">{label}</p>
      <h2 className="sec-head__title">{title}</h2>
      {description ? <p className="sec-head__desc">{description}</p> : null}
    </header>
  )
}
