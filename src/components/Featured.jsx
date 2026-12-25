import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Phone from './Phone'
import { featured } from '../data'

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.8, ease: [0.2, 0.9, 0.2, 1] } }),
}

export function Cinema({ src, poster }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const start = () => {
    const v = ref.current
    v.muted = false
    v.currentTime = 0
    v.controls = true
    v.play()
    setPlaying(true)
  }
  return (
    <div className="cinema">
      <video ref={ref} src={src} poster={poster} muted loop={!playing} playsInline autoPlay preload="metadata" />
      {!playing && (
        <button className="cinema__play" onClick={start}>
          <span className="cinema__ring" />
          <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          <span className="cinema__label">Watch the 2-min story</span>
        </button>
      )}
    </div>
  )
}

export function Guidenia() {
  const g = featured[0]
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [140, -140])
  const y3 = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section className="feature feature--guidenia" id="guidenia" ref={ref}>
      <div className="pyramids" aria-hidden="true" />
      <div className="container">
        <motion.div className="feature__head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.span className="badge badge--gold" variants={rise}>★ Featured · 01</motion.span>
          <motion.div className="brand-row" variants={rise} custom={1}>
            <img src={g.logo} alt="" className="brand-logo" />
            <div>
              <p className="kicker">{g.kicker}</p>
              <h2 className="feature__title">{g.name}</h2>
            </div>
          </motion.div>
          <motion.p className="feature__tagline gold" variants={rise} custom={2}>{g.tagline}</motion.p>
          <motion.p className="feature__desc" variants={rise} custom={3}>{g.description}</motion.p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1 }}>
          <Cinema src={g.video} poster={g.poster} />
        </motion.div>

        <div className="guidenia__split">
          <motion.ol className="goals" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {g.goals.map(([t, d], i) => (
              <motion.li key={t} variants={rise} custom={i}>
                <span className="goals__n">{String(i + 1).padStart(2, '0')}</span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </motion.li>
            ))}
          </motion.ol>
          <div className="fan">
            <motion.img src={g.shots[1]} alt="Guidenia destination screen" className="fan__shot fan__shot--l" style={{ y: y1 }} loading="lazy" />
            <motion.img src={g.shots[0]} alt="Guidenia home screen" className="fan__shot fan__shot--c" style={{ y: y3 }} loading="lazy" />
            <motion.img src={g.shots[2]} alt="Guidenia sign in screen" className="fan__shot fan__shot--r" style={{ y: y2 }} loading="lazy" />
          </div>
        </div>
        <ul className="chips">{g.platforms.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </section>
  )
}

export function Nakl() {
  const n = featured[1]
  return (
    <section className="feature feature--nakl" id="nakl">
      <div className="road" aria-hidden="true" />
      <div className="container nakl__grid">
        <div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
            <motion.span className="badge badge--blue" variants={rise}>★ Featured · 02</motion.span>
            <motion.div className="brand-row" variants={rise} custom={1}>
              <img src={n.logo} alt="" className="brand-logo brand-logo--nakl" />
              <div>
                <p className="kicker">{n.kicker}</p>
                <h2 className="feature__title">{n.name} <span className="arabic">{n.arabic}</span></h2>
              </div>
            </motion.div>
            <motion.p className="feature__tagline blue" variants={rise} custom={2}>{n.tagline}</motion.p>
            <motion.p className="feature__desc" variants={rise} custom={3}>{n.description}</motion.p>
          </motion.div>

          <div className="route">
            <svg viewBox="0 0 400 90" className="route__svg" aria-hidden="true">
              <path id="routePath" d="M20 60 C 110 0, 190 100, 280 40 S 370 30, 380 40" />
              <circle cx="20" cy="60" r="6" className="route__from" />
              <circle cx="380" cy="40" r="6" className="route__to" />
              <g className="route__truck">
                <rect x="-11" y="-7" width="22" height="14" rx="3" />
                <animateMotion dur="5s" repeatCount="indefinite" rotate="auto"><mpath href="#routePath" /></animateMotion>
              </g>
            </svg>
            <div className="route__labels"><span>Sharqia</span><span>Giza</span></div>
          </div>

          <motion.ol className="steps" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {n.steps.map(([t, d], i) => (
              <motion.li key={t} variants={rise} custom={i}>
                <span className="steps__n">{i + 1}</span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </motion.li>
            ))}
          </motion.ol>
          <ul className="chips chips--blue">{n.platforms.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <motion.div className="nakl__phone" initial={{ opacity: 0, y: 60, rotate: 4 }} whileInView={{ opacity: 1, y: 0, rotate: -3 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}>
          <div className="nakl__halo" />
          <Phone video={n.video} poster={n.poster} autoPlay className="phone--xl" />
        </motion.div>
      </div>
      <motion.div className="container cinema-wrap" style={{ '--acc': '#5b8cff' }} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1 }}>
        <Cinema src={n.showcase} poster={n.showcasePoster} />
      </motion.div>
    </section>
  )
}

export function Showcase({ app, index }) {
  const a = app
  return (
    <section className={`feature feature--show feature--${a.id}`} id={a.id} style={{ '--acc': a.accent, '--acc2': a.accent2 }}>
      <div className="show__glow" aria-hidden="true" />
      <div className="container">
        <motion.div className="feature__head" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.span className="badge badge--acc" variants={rise}>★ Featured · {String(index).padStart(2, '0')}</motion.span>
          <motion.div className="brand-row" variants={rise} custom={1}>
            <img src={a.logo} alt="" className="brand-logo brand-logo--acc" />
            <div>
              <p className="kicker">{a.kicker}</p>
              <h2 className="feature__title">{a.name}{a.arabic && <> <span className="arabic arabic--acc">{a.arabic}</span></>}</h2>
            </div>
          </motion.div>
          <motion.p className="feature__tagline acc" variants={rise} custom={2}>{a.tagline}</motion.p>
          <motion.p className="feature__desc" variants={rise} custom={3}>{a.description}</motion.p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1 }}>
          <Cinema src={a.showcase} poster={a.showcasePoster} />
        </motion.div>

        <div className="show__split">
          <motion.ol className="goals goals--acc" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {a.goals.map(([t, d], i) => (
              <motion.li key={t} variants={rise} custom={i}>
                <span className="goals__n">{String(i + 1).padStart(2, '0')}</span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </motion.li>
            ))}
          </motion.ol>
          <motion.div className="show__phone" initial={{ opacity: 0, y: 60, rotate: -4 }} whileInView={{ opacity: 1, y: 0, rotate: 3 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}>
            <div className="show__halo" />
            <Phone video={a.video} poster={a.poster} autoPlay className="phone--xl" />
          </motion.div>
        </div>
        <ul className="chips chips--acc">{a.platforms.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </section>
  )
}
