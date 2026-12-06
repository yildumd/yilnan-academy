import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Header.css'

const SCHOOL_NAV = [
  { to: '/culinary', label: 'Culinary', school: 'culinary' },
  { to: '/technology', label: 'Technology', school: 'technology' },
  { to: '/music', label: 'Music', school: 'music' },
]
const NAV = [
  { to: '/admissions', label: 'Admissions' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/campus', label: 'Campus' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Yilnan Academy home">
      <img src="/brand/icon.svg" alt="" width="40" height="40" />
      <span><b>Yilnan</b><small>ACADEMY</small></span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Brand />

        <nav className={`links${open ? ' open' : ''}`} id="main-nav" aria-label="Main">
          {SCHOOL_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className="school-link" data-school={item.school}>
              <i aria-hidden="true" />{item.label}
            </NavLink>
          ))}
          <span className="sep" aria-hidden="true" />
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
          ))}
          <Link className="btn btn-primary nav-cta" to="/admissions#apply">Apply for 2027</Link>
        </nav>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
