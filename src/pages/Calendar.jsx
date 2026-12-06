import { Link } from 'react-router-dom'
import { CALENDAR, CALENDAR_PDF } from '../data/calendar.js'
import { PROGRAMMES } from '../data/programmes.js'
import { PageHead, CtaBand } from '../components/Bits.jsx'
import './pages.css'

const TERM_SCHOOL = { 'Term 1': 'culinary', 'Term 2': 'technology', 'Term 3': 'music' }

function WeekTable({ title, rows }) {
  return (
    <>
      <h3 className="cal-sub">{title}</h3>
      <div className="table-wrap">
        <table>
          <thead><tr>{CALENDAR.week.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => i === 0 ? <td className="time" key={i}>{c}</td> : <td key={i}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default function Calendar() {
  const outlines = PROGRAMMES.filter((p) => p.downloads && p.slug !== 'professional-chef-programme')
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Admissions', to: '/admissions' }, { label: 'Calendar' }]}
        eyebrow="Academic year 2027"
        title={<>School calendar <em>2027</em></>}
        lede="Three terms, every start date, graduation days and public holidays, plus how a school week runs in the kitchen and the hub."
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <a className="btn btn-primary" href={CALENDAR_PDF} download>Download the calendar (PDF)</a>
          <a className="btn btn-ghost" href="#outlines">Course outlines</a>
        </div>
      </PageHead>

      <section className="section light">
        <div className="wrap">
          <div className="cal-terms">
            {CALENDAR.terms.map((t) => (
              <div className="cal-term" data-school={TERM_SCHOOL[t.name]} key={t.name}>
                <span className="eyebrow">{t.weeks} weeks</span>
                <h3>{t.name}</h3>
                <p>{t.start} to {t.end}</p>
                {t.note && <small>{t.note[0].toUpperCase() + t.note.slice(1)}</small>}
              </div>
            ))}
          </div>

          <div className="cal-cols">
            <div>
              <h2 className="cal-h">Key dates</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th scope="col">Date</th><th scope="col">What happens</th></tr></thead>
                  <tbody>{CALENDAR.key.map(([d, w]) => <tr key={d + w}><td className="time">{d}</td><td>{w}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
            <div>
              <h2 className="cal-h">Public holidays</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th scope="col">Date</th><th scope="col">Holiday</th></tr></thead>
                  <tbody>{CALENDAR.holidays.map(([d, w]) => <tr key={d}><td className="time">{d}</td><td>{w}</td></tr>)}</tbody>
                </table>
              </div>
              <h2 className="cal-h">How it works</h2>
              <ul className="ticks">{CALENDAR.rules.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="week">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">A school week</span>
            <h2>The kitchen and the hub run side by side.</h2>
            <p className="lede">Two separate rooms, so culinary and tech classes happen at the same time. No class has more than 12 students.</p>
          </div>
          <WeekTable title="Kitchen" rows={CALENDAR.week.kitchen} />
          <WeekTable title="Hub" rows={CALENDAR.week.hub} />
        </div>
      </section>

      <section className="section light" id="outlines">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Course outlines</span>
            <h2>Know exactly what you will study.</h2>
            <p className="lede">Every outline lists each week, every recipe or project, how you are assessed and what to bring.</p>
          </div>
          <div className="dl-grid">
            {outlines.map((p) => (
              <div className="dl-card" data-school={p.school} key={p.slug}>
                <span className="school-tag" data-school={p.school}>{p.school === 'culinary' ? 'Culinary' : 'Technology'}</span>
                <h3><Link to={`/programmes/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.duration} · {p.starts || p.comingSoon}</p>
                <a className="btn btn-dark" href={p.downloads[0].href} download>Download PDF</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
