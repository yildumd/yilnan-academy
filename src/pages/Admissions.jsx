import { Link } from 'react-router-dom'
import { PROGRAMMES, SCHOOLS, formatFee } from '../data/programmes.js'
import { CONTACT, ENROLMENT } from '../data/site.js'
import { PageHead } from '../components/Bits.jsx'
import InterestForm from '../components/InterestForm.jsx'
import './pages.css'

const TIMETABLE = [
  { time: '9:00–12:30', what: 'African Cuisine (kitchen) · Software Development (hub)', detail: 'Mon to Thu', who: 'Up to 12 each' },
  { time: '1:30–5:00', what: 'Continental Cuisine (kitchen) · AI Essentials day class or Culinary Technologist lab (hub)', detail: 'Mon to Thu', who: 'Up to 12 each' },
  { time: '5:30–8:30', what: 'Pastry & Baking (kitchen) · AI Essentials evening class (hub)', detail: 'Mon to Thu', who: 'Up to 12 each' },
  { time: 'Friday', what: 'Culinary theory in the hub: costing, menus, food safety, food photography', detail: 'African 9:00–12:30 · Continental 1:30–5:00', who: 'Your class' },
  { time: 'Saturday', what: 'Masterclasses and short courses (mornings) · Bar & Mixology (1:30–5:30)', detail: 'Bar & Mixology from 6 March · masterclasses from 19 June', who: 'Up to 12' },
]

const FAQ = [
  ['When do classes start?', `Enrolment opens in ${ENROLMENT.opens}. The first culinary classes start ${ENROLMENT.classesStart}, and Tech School classes from 5 April 2027. Every start date is in the 2027 school calendar.`],
  ['Is there an early-bird discount?', 'Yes. Pay a 50% deposit at least 4 weeks before your start date (31 January 2027 for March) and you get 10% off the programme fee.'],
  ['Can I pay in instalments?', 'Yes. Pay half when you enrol to secure your place, and the balance when classes begin.'],
  ['Do I need any experience?', 'No. Our certificates start from the basics. Short courses suit people who already cook and want one specific skill.'],
  ['What certificate do I get?', 'Every programme ends with a practical assessment and a Yilnan Academy Certificate of Completion. We are working towards accreditation; until then we do not call our courses diplomas.'],
  ['Are ingredients included?', 'Yes. Ingredients for practical classes are included in culinary fees. Uniform requirements (chef jacket, apron, closed shoes) are shared at enrolment.'],
  ['Do I need a laptop for the Tech School?', 'For Software Development, yes. For AI Essentials, a laptop is best, but a smartphone is enough to start.'],
  ['Can I take both a culinary and a tech programme?', 'Yes. The kitchen and the tech hub are separate rooms. For example, you can cook in the morning African class and take AI Essentials in the evening.'],
  ['When does the School of Music open?', 'The School of Music is being planned now. Join the interest list and you will be the first to hear about dates, programmes and fees.'],
  ['Do you take part in the federal TVET programme?', 'We are working towards taking part. If TVET places become available at Yilnan Academy, we will announce them here.'],
]

export default function Admissions() {
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Admissions' }]}
        eyebrow={`Enrolment opens ${ENROLMENT.opens}`}
        title={<>Admissions <em>and fees</em></>}
        lede="Everything you need to choose a programme, plan your week and hold a place."
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <a className="btn btn-primary" href="#apply">Register interest</a>
          <a className="btn btn-ghost" href="#fees">See all fees</a>
        </div>
      </PageHead>

      <section className="section light">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">How to join</span>
            <h2>Four steps to your first class.</h2>
          </div>
          <div className="steps">
            <div className="step"><h3>Register interest</h3><p>Fill in the form below. It takes a minute and goes straight to our WhatsApp.</p></div>
            <div className="step"><h3>Visit or call</h3><p>Come to an open day or talk to us, and we'll help you pick the right programme.</p></div>
            <div className="step"><h3>Pay your deposit</h3><p>Half the fee secures your place when enrolment opens in January.</p></div>
            <div className="step"><h3>Start classes</h3><p>Pay the balance on your first day, collect your timetable and get cooking or coding.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="fees">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Fees</span>
            <h2>Every programme and its fee.</h2>
            <p className="lede">Pay 50% to hold your place and the balance on your first day. Early birds who pay the deposit 4 weeks before their start date get 10% off.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Programme</th><th scope="col">School</th><th scope="col">Duration</th><th scope="col">Schedule</th><th scope="col">Fee</th></tr>
              </thead>
              <tbody>
                {PROGRAMMES.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      <Link to={`/programmes/${p.slug}`}>{p.title}</Link>
                      {p.comingSoon && <small>{p.comingSoon === 'Planned' ? 'Planned' : `Coming ${p.comingSoon}`}</small>}
                      {p.saving && <small>{p.saving}</small>}
                    </td>
                    <td><span className="school-tag" data-school={p.school}>{SCHOOLS[p.school].short}</span></td>
                    <td>{p.duration}</td>
                    <td>{p.schedule}</td>
                    <td className="num">{formatFee(p.fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section light" id="timetable">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">A week at the academy</span>
            <h2>No more than 12 people cook at once.</h2>
            <p className="lede">Two students per station, and the kitchen and hub run side by side. See the <a href="/calendar">2027 calendar</a> for every date.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Time</th><th scope="col">What runs</th><th scope="col">Class size</th></tr></thead>
              <tbody>
                {TIMETABLE.map((r) => (
                  <tr key={r.time}>
                    <td className="time">{r.time}</td>
                    <td>{r.what}{r.detail && <small>{r.detail}</small>}</td>
                    <td>{r.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Questions</span>
            <h2>Before you enrol</h2>
          </div>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section light" id="apply">
        <div className="wrap enrol-grid">
          <div>
            <span className="eyebrow">Register interest</span>
            <h2 style={{ marginTop: 16 }}>Hold a place <em>for 2027.</em></h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Tell us which programme you want. We'll message you on WhatsApp when enrolment opens,
              and you'll hear about open days first.
            </p>
            <div className="contact-list" style={{ marginTop: 32 }}>
              <div className="contact-item"><span>WhatsApp and phone</span><b>{CONTACT.phoneDisplay}</b></div>
              <div className="contact-item"><span>Email</span><b>{CONTACT.email}</b></div>
            </div>
          </div>
          <InterestForm />
        </div>
      </section>
    </>
  )
}
