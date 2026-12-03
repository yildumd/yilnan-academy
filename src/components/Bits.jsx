import { Link } from 'react-router-dom'
import { SCHOOLS, PROGRAMMES, programmesFor, formatFee } from '../data/programmes.js'
import { waLink } from '../data/site.js'

// A programme card. Takes its colour from the school.
export function ProgrammeCard({ p }) {
  const soon = p.fee == null
  return (
    <Link className="pcard" to={`/programmes/${p.slug}`} data-school={p.school}>
      {p.flagship && <span className="badge">Flagship</span>}
      {p.comingSoon && <span className="badge later">{p.comingSoon}</span>}
      <div className="top">
        <span className="dot">{SCHOOLS[p.school].short}</span>
        <span>{p.duration}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <div className="bottom">
        <span className={`fee${soon ? ' soon' : ''}`}>{formatFee(p.fee)}</span>
        <span className="go">Details <span className="arrow">→</span></span>
      </div>
    </Link>
  )
}

// The heading block at the top of inner pages.
export function PageHead({ crumbs = [], eyebrow, title, lede, children }) {
  return (
    <section className="page-head glow">
      <div className="wrap">
        {crumbs.length > 0 && (
          <div className="crumbs reveal d1">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}> / {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
            ))}
          </div>
        )}
        {eyebrow && <span className="eyebrow reveal d1">{eyebrow}</span>}
        <h1 className="reveal d2">{title}</h1>
        {lede && <p className="lede reveal d3">{lede}</p>}
        {children && <div className="reveal d4">{children}</div>}
      </div>
    </section>
  )
}

// The closing band on most pages.
export function CtaBand({
  title = <>Your place in the <em>first class</em> is waiting.</>,
  text = 'Ask us anything about programmes, fees or visiting the campus. A real person answers on WhatsApp.',
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="btn-row">
          <Link className="btn btn-primary" to="/admissions#apply">Register interest <span className="arrow">→</span></Link>
          <a className="btn btn-ghost" href={waLink('Hello Yilnan Academy, I have a question.')} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

// The three school cards: each school in its own colour.
export function SchoolCards({ except }) {
  const keys = Object.keys(SCHOOLS).filter((k) => k !== except)
  return (
    <div className={`schools n${keys.length}`}>
      {keys.map((k) => {
        const s = SCHOOLS[k]
        const list = programmesFor(k).slice(0, 3)
        return (
          <Link key={k} className="school" to={s.path} data-school={k}>
            <div className="s-top">
              <span className="status">{s.status}</span>
              <img src={`/brand/school-${k}.svg`} alt="" width="64" height="64" />
              <h3><small>School of</small>{s.name.replace('School of ', '')}</h3>
            </div>
            <div className="s-body">
              <p>{s.tagline}</p>
              <ul className="s-list">
                {list.map((p) => (
                  <li key={p.slug}>{p.title}<span>{p.comingSoon || p.duration}</span></li>
                ))}
              </ul>
              <span className="s-link">{k === 'music' ? 'Join the interest list' : `Enter the ${s.short}`} <span className="arrow">→</span></span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

// A slow, endless strip of programme names.
export function Marquee() {
  const names = PROGRAMMES.filter((p) => p.slug !== 'short-courses').map((p) => p.title)
  return (
    <div className="strip" aria-hidden="true">
      <div className="marq">
        {[...names, ...names].map((n, i) => <span key={i}>{n}</span>)}
      </div>
    </div>
  )
}
