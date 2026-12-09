import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BadgeCheck, BarChart3, MapPin, Terminal } from "lucide-react";


// Define the experience data as an array of objects
const experience = [
  {
    company: "Sprott",
    role: "Institutional Client Relations Associate",
    date: "Jul 2026 — Present",
    location: "New York, NY",
    description: null,
  },
  {
    company: "DWS",
    role: "Client Coverage Analyst · Multi-Team Rotations",
    date: "Sep 2024 — Jun 2026",
    location: "New York, NY",
    description: "Analyzed AUM trends and flows for six partner firms, built a prospecting dataset of 9,000+ RIAs, and automated Bloomberg-linked reporting for 40+ ETFs across retail and institutional coverage teams.",
  },
  {
    company: "Jennison Associates",
    role: "Database Management Intern",
    date: "Jun 2023 — Apr 2024",
    location: "New York, NY",
    description: "Maintained data for 30+ investment products across 14 consultant databases, including eVestment, Mercer, and Callan, to support institutional RFPs, RFIs, and DDQs.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Danielle Goldman, home">DG<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
        </nav>
      </header>

      <section id="top" className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> NEW YORK, NEW YORK</div>
          <h1>Hi, I&apos;m<br /><em>Danielle.</em></h1>
          <p className="hero-role">Institutional Client Relations Associate at Sprott</p>
          <p className="hero-intro">I work across institutional client relations and asset management, with experience turning fund flows, ETF performance, and client data into useful coverage insights.</p>
          <a className="primary-link" href="#experience">Explore my experience <ArrowDownRight size={18} strokeWidth={1.8} /></a>
        </div>
        <div className="portrait-area" aria-label="Portrait area for Danielle's photo">
          <div className="portrait-decor portrait-decor-one" />
          <div className="portrait-decor portrait-decor-two" />
          <div className="portrait-ring">
            <div className="portrait-image">
              <Image src="/hero/danielle-photo.jpg" alt="Danielle Goldman" fill priority sizes="(max-width: 700px) 280px, 430px" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-band">
        <div className="section-wrap about-content">
          <span className="section-kicker">01 / ABOUT</span>
          <p>Turning market data into <em>clearer client conversations.</em></p>
          <div className="about-details"><MapPin size={17} /> New York based · Economics graduate of Colgate University</div>
        </div>
      </section>

      <section id="experience" className="experience section-wrap">
        <div className="section-heading">
          <span className="section-kicker">02 / THE JOURNEY</span>
          <h2>Experience<span>.</span></h2>
          <p>Experience across national accounts, ETF coverage, institutional reporting, and consultant databases.</p>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <span className="item-number">0{index + 1}</span>
              <div>
                <h3>{item.company}</h3>
                <p className="job-role">{item.role}</p>
                {item.description && <p className="job-description">{item.description}</p>}
              </div>
              <div className="job-meta"><span>{item.date}</span><span>{item.location}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
            </article>
          ))}
        </div>
        <p className="earlier-work">At DWS, I also developed Morningstar Direct performance dashboards and standardized 25 Salesforce outreach campaigns. Earlier roles include Athleta and LOTUS in London.</p>
      </section>

      <section id="credentials" className="credentials-section">
        <div className="section-wrap credentials-layout">
          <div className="credentials-intro"><span className="section-kicker">03 / TOOLKIT</span><h2>What I<br /><em>work with.</em></h2></div>
          <div className="credentials-grid">
            <article className="credential-card"><BadgeCheck size={25} strokeWidth={1.5} aria-hidden="true" /><h3>Licenses</h3><p>Series 7 · Series 63 · Securities Industry Essentials (SIE)</p></article>
            <article className="credential-card"><BarChart3 size={25} strokeWidth={1.5} aria-hidden="true" /><h3>Market & client tools</h3><p>Bloomberg Terminal · Morningstar Direct · Salesforce CRM</p></article>
            <article className="credential-card"><Terminal size={25} strokeWidth={1.5} aria-hidden="true" /><h3>Analysis</h3><p>Advanced Excel, including VLOOKUP and Pivot Tables · Python · Stata</p></article>
          </div>
        </div>
      </section>

      <section id="education" className="education-section">
        <div className="section-wrap education-layout">
          <div><span className="section-kicker">04 / EDUCATION</span><h2>Where it<br /><em>started.</em></h2></div>
          <div className="education-card"><span className="education-monogram">C</span><div><p className="education-label">MAY 2024 · HAMILTON, NY</p><h3>Colgate University</h3><p>B.A. in Economics · Minor in Educational Studies</p><p className="education-honors">Magna Cum Laude · Omicron Delta Epsilon · Dean&apos;s Award</p></div><ArrowUpRight className="education-arrow" size={22} aria-hidden="true" /></div>
        </div>
        <div className="section-wrap thesis-note"><strong>Senior economics thesis</strong><span>Used Stata and multivariate regression to study the relationship between marijuana legalization and traffic accidents in Washington, D.C.</span></div>
      </section>

      <footer className="footer section-wrap"><a className="wordmark" href="#top">DG<span>.</span></a><p>Danielle Goldman · New York, NY</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
