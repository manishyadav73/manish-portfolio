export default function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee__group">
            {items.map((item, index) => (
              <li key={`${copy}-${item}`} className={index % 2 ? 'is-outline' : ''}>
                {item}
                <i />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
