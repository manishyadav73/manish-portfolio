import { ArrowUp } from 'lucide-react'
import '../styles/footer.css'
import { footerCopy } from '../data/site'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__bar">
        <p>{footerCopy.copyright}</p>
        <p>{footerCopy.built}</p>
        <a href="#top">
          {footerCopy.top}
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  )
}
