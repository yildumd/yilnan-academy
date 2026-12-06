import { Link } from 'react-router-dom'
import { CONTACT, waLink } from '../data/site.js'
import { Brand } from './Header.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Brand />
            <p>A Yilnan Global Concepts institution. Culinary arts, technology and music in Rayfield, Jos.</p>
          </div>
          <nav aria-label="Schools">
            <h5>Schools</h5>
            <Link to="/culinary">Hospitality &amp; Culinary Arts</Link>
            <Link to="/technology">Technology</Link>
            <Link to="/music">Music</Link>
            <Link to="/flavour-library">Flavour Library</Link>
          </nav>
          <nav aria-label="Academy">
            <h5>Academy</h5>
            <Link to="/admissions">Admissions &amp; fees</Link>
            <Link to="/calendar">Calendar &amp; course outlines</Link>
            <Link to="/campus">Campus</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div>
            <h5>Contact</h5>
            <a href={waLink()} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`tel:+${CONTACT.whatsapp}`}>{CONTACT.phoneDisplay}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <p>{CONTACT.area}</p>
          </div>
        </div>
        <div className="watermark" aria-hidden="true">Yilnan Academy</div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} Yilnan Academy · Built by <a href="https://yilnanglobal.com" target="_blank" rel="noopener">Yilnan Global Concepts</a></span>
          <span className="tag">Building. Growing. Delivering.</span>
        </div>
      </div>
    </footer>
  )
}
