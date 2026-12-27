import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import Hero from './components/Hero'
import { Guidenia, Nakl, Showcase } from './components/Featured'
import Work from './components/Work'
import { profile, stack, featured } from './data'

function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <div className="container nav__in">
        <a href="#top" className="logo"><span className="logo__mark">A</span><span>{profile.name.split(' ')[0]}<b>.dev</b></span></a>
        <nav>
          <a href={profile.cv} download className="nav__cta nav__cta--cv">CV ↓</a>
          <a href="#contact" className="nav__cta">Let’s talk</a>
        </nav>
      </div>
    </header>
  )
}

function Marquee() {
  const row = [...stack, ...stack]
  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee__track">
        {row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </div>
    </div>
  )
}

function Process() {
  const items = [
    ['01', 'Product first', 'I start from the user’s journey, then shape screens, states and edge cases before code.'],
    ['02', 'Clean architecture', 'Feature-based layers, Bloc/Cubit state, typed models and mock servers so apps run before the backend exists.'],
    ['03', 'Full platform', 'Mobile app, admin dashboard and API together: NestJS, Prisma, React, payments and notifications.'],
    ['04', 'Arabic-native', 'RTL layouts, Arabic and English, local payment flows and real-world Middle-East use cases.'],
  ]
  return (
    <section className="process">
      <div className="container">
        <div className="section-head">
          <p className="kicker">How I work</p>
          <h2 className="section-title">From idea to <span className="grad">store-ready.</span></h2>
        </div>
        <div className="process__grid">
          {items.map(([n, t, d], i) => (
            <motion.article key={n} className="process__item" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1, duration: 0.7 }}>
              <span className="process__n">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__orb" aria-hidden="true" />
      <div className="container contact__in">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          Have an app in mind?<br /><span className="grad">Let’s build it.</span>
        </motion.h2>
        <p>Mobile apps, dashboards and the APIs behind them, designed and shipped end to end.</p>
        <div className="contact__actions">
          <a className="btn btn--primary btn--big" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn btn--ghost btn--big" href={profile.cv} download>Download CV ↓</a>
        </div>
        <ul className="contact__list">
          <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>Phone</span><a href={`tel:+${profile.phoneRaw}`}>{profile.phone}</a></li>
          <li><span>WhatsApp</span><a href={`https://wa.me/${profile.phoneRaw}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">abdalla-samir ↗</a></li>
          <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">abdallaS117 ↗</a></li>
          <li><span>Location</span><b>{profile.location}</b></li>
        </ul>
      </div>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </footer>
    </section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    const anchors = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      e.preventDefault()
      lenis.scrollTo(a.getAttribute('href'), { offset: -70 })
    }
    document.addEventListener('click', anchors)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener('click', anchors) }
  }, [])

  useEffect(() => {
    const glow = document.querySelector('.cursor-glow')
    const move = (e) => glow && glow.style.setProperty('transform', `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`)
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Guidenia />
        <Nakl />
        <Showcase app={featured[2]} index={3} />
        <Showcase app={featured[3]} index={4} />
        <Work />
        <Process />
        <Contact />
      </main>
    </>
  )
}
