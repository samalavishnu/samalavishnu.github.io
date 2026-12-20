import { useEffect, useState } from 'react'
import FedCanvas from './FedCanvas.jsx'
import { profile, projects, skills, education } from './data.js'

const links = ['about', 'projects', 'skills', 'education', 'contact']

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap split">
        <header className="split-head">
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        <div>{children}</div>
      </div>
    </section>
  )
}

function Project({ p, open, toggle }) {
  return (
    <article className={'project' + (open ? ' open' : '')}>
      <button className="project-head" aria-expanded={open} onClick={toggle}>
        <span className="project-title">{p.title}</span>
        <span className="badge">{p.status}</span>
        <span className="project-sum">{p.summary}</span>
        <span className="plus" aria-hidden="true" />
      </button>
      <div className="project-body"><div>
        <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
        <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        {p.link && <a className="textlink" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a>}
      </div></div>
    </article>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'))
  const [openIdx, setOpenIdx] = useState(0)
  const [active, setActive] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme) }, [theme])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(id => io.observe(document.getElementById(id)))
    return () => io.disconnect()
  }, [])
  const copy = () => navigator.clipboard.writeText(profile.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800) })

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <nav className="nav"><div className="wrap nav-in">
        <a href="#top" className="mark" aria-label="Home">VT</a>
        <ul>{links.map(l => <li key={l}><a href={'#' + l} className={active === l ? 'on' : ''}>{l[0].toUpperCase() + l.slice(1)}</a></li>)}</ul>
        <button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
      </div></nav>

      <header id="top" className="hero"><div className="wrap hero-in">
        <div className="hero-text">
          <h1><span>Samala</span><span>Vishnu Teja</span></h1>
          <p className="lead">I build web products end to end, and I research how medical-imaging models can learn from many sources without ever sharing the data.</p>
          <p className="meta">Final-year B.Tech student, Computer Science (AI & ML), based in Warangal, India.</p>
          <div className="cta">
            <a className="btn primary" href="#projects">See my projects</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <FedCanvas />
      </div></header>

      <main>
        <Section id="about" title="About" intro="A developer who likes shipping, and a researcher who likes asking why it works.">
          <p className="big">I’m a Computer Science (AI & ML) student who builds complete products: databases, secured APIs, responsive interfaces, payments and live notifications.</p>
          <p>Alongside that, I work on federated learning, where several parties train one model without pooling their data. My current project applies it to tuberculosis chest X-rays and tests how well different methods hold up with and without differential privacy.</p>
          <p>I write down what I build. Requirements, API references and testing guides come with my projects, so someone else can pick them up.</p>
        </Section>

        <Section id="projects" title="Projects" intro="Select a project to see what I built and how.">
          {projects.map((p, i) => <Project key={p.title} p={p} open={openIdx === i} toggle={() => setOpenIdx(openIdx === i ? -1 : i)} />)}
        </Section>

        <Section id="skills" title="Skills" intro="The tools I use most, grouped by what they do.">
          <dl className="skills">{skills.map(([g, items]) => (
            <div key={g}><dt>{g}</dt><dd>{items.map(t => <span key={t}>{t}</span>)}</dd></div>
          ))}</dl>
        </Section>

        <Section id="education" title="Education">
          <ol className="timeline">{education.map(e => (
            <li key={e.school}>
              <h3>{e.school}</h3>
              <p>{e.what}</p>
              <p className="dim">{e.place}. {e.when}. {e.score}.</p>
            </li>
          ))}</ol>
        </Section>

        <Section id="contact" title="Contact" intro="I’m looking for software engineering and AI/ML opportunities.">
          <button className="mail" onClick={copy}>{profile.email}</button>
          <p className="dim" role="status">{copied ? 'Email copied.' : 'Select the address to copy it.'}</p>
          <div className="cta">
            <a className="btn" href={'mailto:' + profile.email}>Send an email</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.phoneHref}>{profile.phone}</a>
          </div>
        </Section>
      </main>
      <footer className="foot"><div className="wrap">© 2026 {profile.name}. Built with React and Vite.</div></footer>
    </>
  )
}
