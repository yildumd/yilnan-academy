import { Link } from 'react-router-dom'
import { programmeBySlug, formatFee } from '../data/programmes.js'
import { SchoolCards, Marquee, CtaBand } from '../components/Bits.jsx'
import './Home.css'

const MEETS = [
  { title: 'Every chef goes digital', text: 'Culinary students learn AI recipe costing, food photography and selling online, not just cooking.' },
  { title: 'Graduate with a business online', text: 'Tech students build an online menu or shop for each culinary graduate as part of their own training.' },
  { title: 'A sound for every brand', soon: true, text: 'Music students will score the jingles and videos for businesses built at the academy.' },
]

const STEPS = [
  { title: 'Register your interest', text: 'Message us on WhatsApp or fill the short form. We reply the same day.' },
  { title: 'Visit an open day', text: 'See the kitchen, meet the instructors and taste what students cook.' },
  { title: 'Pay your deposit', text: 'Half the fee secures your place. Pay the rest when classes begin.' },
  { title: 'Start in March 2027', text: 'Culinary classes begin in the first week of March. Tech classes follow in April.' },
]

export default function Home() {
  const flagship = programmeBySlug('professional-chef-diploma')
  const early = Math.round(flagship.fee * 0.9)

  return (
    <>
      {/* Hero */}
      <section className="home-hero glow">
        <div className="orbit reveal d4" aria-hidden="true">
          <img className="o1" src="/brand/school-culinary.svg" alt="" />
          <img className="o2" src="/brand/school-technology.svg" alt="" />
          <img className="o3" src="/brand/school-music.svg" alt="" />
        </div>
        <div className="wrap">
          <div className="kicker reveal d1"><span className="star" />Enrolment opens January 2027 · Rayfield, Jos</div>
          <h1 className="reveal d2">
            <span className="w1">Cook.</span> <span className="w2">Code.</span><br />
            <span className="w3">Compose.</span>
          </h1>
          <p className="lede reveal d3">
            Yilnan Academy brings <b>culinary arts, technology and music</b> under one roof in Jos. Three schools,
            each taught by people who do the work, with small classes and a campus built for making things.
          </p>
          <div className="btn-row reveal d4" style={{ marginTop: 40 }}>
            <Link className="btn btn-primary" to="/admissions#apply">Apply for 2027 <span className="arrow">→</span></Link>
            <a className="btn btn-ghost" href="#schools">Explore the schools</a>
          </div>
          <div className="meta reveal d5">
            <div><b>3</b><span>Schools, one campus</span></div>
            <div><b>6</b><span>Professional cooking stations</span></div>
            <div><b>Mar ’27</b><span>First classes begin</span></div>
            <div><b>10%</b><span>Early-bird discount</span></div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Schools */}
      <section className="section light" id="schools">
        <div className="wrap">
          <div className="sec-head split">
            <div><span className="eyebrow">Our schools</span><h2 style={{ marginTop: 16 }}>Three schools. Each with its own craft.</h2></div>
            <p>Choose your school, or cross between them. Every programme is practical, small and built around real work.</p>
          </div>
          <SchoolCards />
        </div>
      </section>

      {/* Where the schools meet */}
      <section className="section">
        <div className="wrap fusion">
          <div className="venn" aria-hidden="true">
            <i className="v1" /><i className="v2" /><i className="v3" />
            <img src="/brand/icon.svg" alt="" />
            <em className="l1">Culinary</em><em className="l2">Technology</em><em className="l3">Music</em>
          </div>
          <div>
            <span className="eyebrow">Where the schools meet</span>
            <h2 style={{ margin: '16px 0 36px' }}>One campus. <em>Every craft</em> feeds the others.</h2>
            <div className="meets">
              {MEETS.map((m, i) => (
                <div className="meet" key={m.title}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{m.title}{m.soon && <span className="soon-tag">With Music</span>}</h3>
                    <p>{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship */}
      <section className="section light" data-school="culinary">
        <div className="wrap flag">
          <figure>
            <img src="/img/kitchen-render.jpg" alt="Students cooking in the Yilnan Academy training kitchen" width="1400" height="1050" loading="lazy" />
            <figcaption>Artist's impression of the training kitchen</figcaption>
          </figure>
          <div>
            <span className="eyebrow">Flagship programme</span>
            <h2 style={{ margin: '16px 0 12px' }}>{flagship.title}</h2>
            <p className="muted">{flagship.subtitle} cuisine · {flagship.duration} · {flagship.schedule}</p>
            <div className="price">
              <b>{formatFee(flagship.fee)}</b>
              <span className="muted">or two instalments</span>
              <span className="eb">{formatFee(early)} if you pay a deposit by 31 Jan 2027</span>
            </div>
            <ul className="mods">
              <li>Knife skills, hygiene &amp; food safety</li><li>Nigeria, region by region</li>
              <li>French technique &amp; mother sauces</li><li>Plateau on the plate</li>
              <li>Menu costing with AI</li><li>Final project: a full menu</li>
            </ul>
            <Link className="btn btn-dark" to={`/programmes/${flagship.slug}`}>See the full programme <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* Campus */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head split">
            <div><span className="eyebrow">The campus</span><h2 style={{ marginTop: 16 }}>Built in the open, <em>brick by brick.</em></h2></div>
            <p>We're turning a family compound in Rayfield into a working academy. Follow the build from the first wall to the first class.</p>
          </div>
          <div className="shots3">
            <figure className="shot"><img src="/img/storeroom-before.jpg" alt="The old storeroom before work began" loading="lazy" /><figcaption><b>Before</b>The old storeroom, ready to be reimagined.</figcaption></figure>
            <figure className="shot"><img src="/img/walls-up.jpg" alt="New walls with lintels cast" loading="lazy" /><figcaption><b>Now</b>New walls and lintels up, all self-funded.</figcaption></figure>
            <figure className="shot"><img src="/img/hall-in-progress.jpg" alt="The lecture hall in progress" loading="lazy" /><figcaption><b>Next</b>The lecture hall and teaching kitchen, ready for March 2027.</figcaption></figure>
          </div>
          <Link className="btn btn-ghost" to="/campus" style={{ marginTop: 36 }}>Follow the build <span className="arrow">→</span></Link>
        </div>
      </section>

      {/* Admissions */}
      <section className="section light">
        <div className="wrap">
          <div className="sec-head split">
            <div><span className="eyebrow">Admissions</span><h2 style={{ marginTop: 16 }}>Four steps to your place in the first class.</h2></div>
            <p>Places are limited by kitchen stations and class sizes. Early birds who pay a deposit by 31 January 2027 save 10%.</p>
          </div>
          <div className="big-steps">
            {STEPS.map((s, i) => (
              <div className="bstep" key={s.title}>
                <div className="n">{String(i + 1).padStart(2, '0')}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
