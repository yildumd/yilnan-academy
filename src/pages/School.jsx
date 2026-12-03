import { Link } from 'react-router-dom'
import { SCHOOLS, programmesFor, programmeBySlug, formatFee } from '../data/programmes.js'
import { ProgrammeCard, CtaBand, SchoolCards } from '../components/Bits.jsx'
import TechVisual from '../components/TechVisual.jsx'
import './School.css'

const HEADS = {
  culinary: { why: 'More than a cooking school.', progs: 'All culinary programmes', cta: <>Hold a <em>kitchen place</em> for 2027.</> },
  technology: { why: 'Learn by building things that work.', progs: 'Tech programmes', cta: <>Be first in the <em>April 2027</em> class.</> },
  music: { why: 'What the School of Music will offer.', progs: 'Planned programmes', cta: <>Be the first to hear when <em>Music</em> opens.</> },
}

export default function School({ school }) {
  const s = SCHOOLS[school]
  const h = HEADS[school]
  const programmes = programmesFor(school)

  return (
    <div data-school={school}>
      {/* Hero */}
      <section className="school-hero glow">
        <div className="wrap school-hero-grid">
          <div>
            <div className="crumbs reveal d1"><Link to="/">Home</Link> / {s.short}</div>
            <div className="school-id reveal d1">
              <img src={`/brand/school-${school}.svg`} alt="" width="56" height="56" />
              <span className="status">{s.status}</span>
            </div>
            <h1 className="reveal d2"><small>School of</small>{s.name.replace('School of ', '')}</h1>
            <p className="lede reveal d3">{s.tagline} {s.intro}</p>
            <div className="pills reveal d3">
              <span>{s.schedule}</span>
              <span>{school === 'culinary' ? 'About 4 students per station' : school === 'technology' ? 'Up to 15 per class' : 'Small groups'}</span>
            </div>
            <div className="btn-row reveal d4" style={{ marginTop: 32 }}>
              <Link className="btn btn-primary" to={`/admissions?school=${school}#apply`}>
                {school === 'music' ? 'Join the interest list' : 'Apply for 2027'} <span className="arrow">→</span>
              </Link>
              <a className="btn btn-ghost" href="#programmes">See programmes</a>
            </div>
          </div>
          <div className="reveal d4">
            {school === 'technology' && <TechVisual tall />}
            {school === 'culinary' && (
              <figure className="school-media">
                <img src={s.image} alt={s.imageAlt} width="1400" height="1050" />
                <figcaption>Artist's impression of the finished training kitchen</figcaption>
              </figure>
            )}
            {school === 'music' && <MusicVisual />}
          </div>
        </div>
      </section>

      {/* Why this school */}
      <section className="section light">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{school === 'music' ? 'The plan' : 'Why study here'}</span>
            <h2>{h.why}</h2>
          </div>
          <div className="why-grid">
            {s.why.map((w, i) => (
              <div key={w.title} className="why">
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {school === 'culinary' && <CulinaryPaths />}

      {/* Programmes */}
      <section className={`section${school === 'culinary' ? ' light' : ''}`} id="programmes">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Programmes and fees</span>
            <h2>{h.progs}</h2>
            <p className="lede">
              {school === 'music'
                ? 'These outlines are planned and may change. Dates and fees will be announced to the interest list first.'
                : 'Tap a programme to see its modules, schedule and what you can do when you finish.'}
            </p>
          </div>
          <div className="rail">
            {programmes.map((p) => <ProgrammeCard key={p.slug} p={p} />)}
          </div>
          {school !== 'music' && (
            <p className="note" style={{ marginTop: 26 }}>
              Fees can be paid in two instalments, and early birds who pay a deposit by 31 January 2027 get 10% off.
              {school === 'technology' && ' Tech fees will be announced before enrolment opens.'}
            </p>
          )}
        </div>
      </section>

      {school === 'culinary' && (
        <section className="section">
          <div className="wrap feature">
            <div>
              <span className="eyebrow">Plateau on the plate</span>
              <h2 style={{ marginTop: 16 }}>Cook with what <em>Jos grows best.</em></h2>
              <p className="lede" style={{ marginTop: 20 }}>
                The highlands of Plateau grow produce the rest of Nigeria buys. Our students learn to cook it
                well, cost it properly and present it like a restaurant would.
              </p>
              <Link className="btn btn-ghost" to="/flavour-library" style={{ marginTop: 28 }}>The African Flavour Library <span className="arrow">→</span></Link>
            </div>
            <ul className="produce">
              <li><b>Acha (fonio)</b><span>An ancient grain now sold worldwide as a superfood</span></li>
              <li><b>Irish potatoes</b><span>From chips and gratins to potato porridge</span></li>
              <li><b>Strawberries</b><span>Desserts, jams, drinks and pastry</span></li>
              <li><b>Highland vegetables</b><span>Carrots, cabbage, lettuce and more for salads and sides</span></li>
            </ul>
          </div>
        </section>
      )}

      {school === 'technology' && (
        <section className="section light">
          <div className="wrap feature">
            <div>
              <span className="eyebrow">Where the schools meet</span>
              <h2 style={{ marginTop: 16 }}>Your first client is <em>in the next room.</em></h2>
              <p className="lede" style={{ marginTop: 20 }}>
                Tech students build real websites, online menus and ordering pages for the food businesses
                of our culinary graduates. You get a real brief, a real deadline and work you can show.
              </p>
            </div>
            <div className="panel">
              <span className="eyebrow">Coming later</span>
              <ul className="ticks" style={{ marginTop: 16 }}>
                {s.later.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* The other schools */}
      <section className="section light">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow" style={{ color: 'var(--blue)' }}>Also at Yilnan Academy</span>
            <h2>Explore the other schools</h2>
          </div>
          <SchoolCards except={school} />
        </div>
      </section>

      <CtaBand title={h.cta} />
    </div>
  )
}

// Three ways to study cooking, side by side.
function CulinaryPaths() {
  const paths = [
    { p: programmeBySlug('african-cuisine-diploma'), label: 'Just the African kitchen' },
    { p: programmeBySlug('continental-cuisine-diploma'), label: 'Just the continental kitchen' },
    { p: programmeBySlug('professional-chef-diploma'), label: 'Both, with a final project', best: true },
  ]
  return (
    <section className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Choose your path</span>
          <h2>African, continental, <em>or both.</em></h2>
          <p className="lede">Take one 3-month diploma, or both kitchens in the 6-month Professional Chef Diploma.</p>
        </div>
        <div className="paths">
          {paths.map(({ p, label, best }) => (
            <Link key={p.slug} to={`/programmes/${p.slug}`} className={`path${best ? ' best' : ''}`}>
              {best && <span className="badge">Best value</span>}
              <span className="path-label">{label}</span>
              <h3>{p.title}</h3>
              <div className="path-meta">
                <span>{p.duration}</span>
                <b>{formatFee(p.fee)}</b>
              </div>
              <p>{best ? p.saving : p.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// A simple sound-wave panel for the School of Music, until real studio photos exist.
function MusicVisual() {
  const bars = [18, 34, 52, 40, 70, 88, 60, 44, 76, 96, 70, 50, 82, 62, 38, 56, 30, 46, 24, 14]
  return (
    <div className="music-visual" role="img" aria-label="A sound wave, representing the planned School of Music">
      <div className="mv-bars">
        {bars.map((b, i) => <i key={i} style={{ height: `${b}%`, animationDelay: `${-i * 0.18}s` }} />)}
      </div>
      <div className="mv-caption"><b>School of Music</b><span>Studio plans in progress</span></div>
    </div>
  )
}
