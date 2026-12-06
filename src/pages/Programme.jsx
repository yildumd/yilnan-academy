import { Link, useParams } from 'react-router-dom'
import { SCHOOLS, programmeBySlug, programmesFor, formatFee } from '../data/programmes.js'
import { ProgrammeCard, CtaBand } from '../components/Bits.jsx'
import NotFound from './NotFound.jsx'
import './Programme.css'

export default function Programme() {
  const { slug } = useParams()
  const p = programmeBySlug(slug)
  if (!p) return <NotFound />

  const s = SCHOOLS[p.school]
  const planned = p.comingSoon === 'Planned'
  const related = programmesFor(p.school).filter((x) => x.slug !== p.slug).slice(0, 3)
  const applyLink = `/admissions?programme=${p.slug}#apply`
  const early = typeof p.fee === 'number' ? Math.round(p.fee * 0.9) : null
  const modules = p.modules.filter((m) => !m.startsWith('Planned outline'))

  return (
    <div data-school={p.school}>
      <section className="prog-head glow">
        <div className="wrap">
          <div className="crumbs reveal d1">
            <Link to="/">Home</Link> / <Link to={s.path}>{s.short}</Link> / {p.title}
          </div>
          <div className="prog-head-grid">
            <div>
              <span className="eyebrow reveal d1">
                {planned ? `${s.name} · planned` : p.comingSoon ? `Coming ${p.comingSoon}` : s.name}
              </span>
              <h1 className="reveal d2">{p.title}</h1>
              {p.subtitle && <p className="prog-sub reveal d2">{p.subtitle}</p>}
              <p className="lede reveal d3">{p.summary}</p>
            </div>
            <aside className="prog-card reveal d3" aria-label="Programme details">
              <div className="pc-top">
                <img src={`/brand/school-${p.school}.svg`} alt="" width="44" height="44" />
                <span>{s.short}</span>
                {p.flagship && <span className="pc-flag">Flagship</span>}
              </div>
              <dl>
                <div><dt>Duration</dt><dd>{p.duration}</dd></div>
                <div><dt>Schedule</dt><dd>{p.schedule}</dd></div>
                <div><dt>Class size</dt><dd>{p.classSize}</dd></div>
                <div><dt>Starts</dt><dd>{p.starts || p.comingSoon || s.starts}</dd></div>
              </dl>
              <div className="pc-fee">
                <span>Fee</span>
                <b className={p.fee == null ? 'soon' : ''}>{formatFee(p.fee)}</b>
              </div>
              {early && <p className="pc-early">{formatFee(early)} for early birds who pay a 50% deposit 4 weeks before their start date</p>}
              {p.saving && <p className="pc-saving">{p.saving}</p>}
              <Link className="btn btn-primary" to={applyLink}>
                {p.comingSoon ? 'Join the interest list' : 'Apply for this programme'} <span className="arrow">→</span>
              </Link>
              {p.downloads?.map((d) => (
                <a key={d.href} className="btn btn-ghost pc-dl" href={d.href} download>
                  Download {d.label.toLowerCase()} (PDF)
                </a>
              ))}
            </aside>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap prog-body">
          <div className="prog-main">
            {planned && <p className="planned-note">This is a planned outline. Content, dates and fees may change before the School of Music opens.</p>}
            {p.terms ? (
              <>
                <h2>What you'll learn, <em>term by term</em></h2>
                <div className="terms">
                  {p.terms.map((t) => (
                    <div className="term" key={t.name}>
                      <span className="eyebrow">{t.weeks}</span>
                      <h3>{t.name}</h3>
                      <ul className="ticks">{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2>What you'll learn</h2>
                <ol className="modules">
                  {modules.map((m) => <li key={m}>{m}</li>)}
                </ol>
              </>
            )}
            {p.downloads && (
              <div className="dl-box">
                <div>
                  <span className="eyebrow">Full course outline</span>
                  <p>Every week, every {p.school === 'culinary' ? 'recipe' : 'project'}, how you are assessed, start dates and what to bring.</p>
                </div>
                <div className="dl-links">
                  {p.downloads.map((d) => (
                    <a key={d.href} className="btn btn-dark" href={d.href} download>{d.label} (PDF)</a>
                  ))}
                  <Link className="btn btn-ghost" to="/calendar">School calendar 2027</Link>
                </div>
              </div>
            )}
          </div>
          <div className="prog-side">
            <div className="panel">
              <span className="eyebrow">Who it's for</span>
              <p style={{ marginTop: 12 }}>{p.forWho}</p>
            </div>
            <div className="panel">
              <span className="eyebrow">When you finish, you can</span>
              <ul className="ticks" style={{ marginTop: 16 }}>
                {p.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
            <div className="panel">
              <span className="eyebrow">Every programme includes</span>
              <ul className="ticks" style={{ marginTop: 16 }}>
                <li>A practical final assessment</li>
                <li>A Yilnan Academy certificate</li>
                {p.school === 'culinary'
                  ? <li>Ingredients for practical classes</li>
                  : <li>A finished project for your portfolio</li>}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Also in the {s.short}</span>
              <h2>Other programmes</h2>
            </div>
            <div className="rail">
              {related.map((r) => <ProgrammeCard key={r.slug} p={r} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </div>
  )
}
