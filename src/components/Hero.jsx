import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Starfield from './Starfield'
import Phone from './Phone'
import Counter from './Counter'
import { profile, stats, featured, apps } from '../data'

const words = ['Apps', 'people', 'actually', 'love', 'to', 'use.']

export default function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-14, 14])
  const rotX = useTransform(sy, [-1, 1], [10, -10])
  const backX = useTransform(sx, [-1, 1], [-30, 30])
  const frontX = useTransform(sx, [-1, 1], [30, -30])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  const nakl = featured[1]
  const left = apps.find((a) => a.id === 'doctor-finder')
  const right = apps.find((a) => a.id === 'learning')

  return (
    <section className="hero" id="top" onPointerMove={onMove}>
      <Starfield />
      <div className="hero__aurora" aria-hidden="true" />
      <div className="hero__grid container">
        <div className="hero__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <span className="dot" /> {profile.name} · {profile.role}
          </motion.p>
          <h1 className="hero__title" aria-label={words.join(' ')}>
            {words.map((w, i) => (
              <span className="word-mask" key={i}>
                <motion.span
                  className={i === 3 ? 'grad' : undefined}
                  initial={{ y: '110%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            )).reduce((acc, el, i) => (i ? [...acc, ' ', el] : [el]), [])}
          </h1>
          <motion.p className="hero__sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            I design and build polished Flutter apps and the platforms behind them, from travel
            and logistics marketplaces to education, health and kids products. More than 25 apps built, fourteen of them right here.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
            <a href="#guidenia" className="btn btn--primary">See the work <span aria-hidden>↓</span></a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">GitHub ↗</a>
            <a href={profile.cv} download className="btn btn--ghost">Download CV ↓</a>
          </motion.div>
          <motion.dl className="stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt><Counter value={s.value} suffix={s.suffix} /></dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="hero__stage"
          style={{ rotateY: rotY, rotateX: rotX }}
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <motion.div className="stage__phone stage__phone--left" style={{ x: backX }}>
            <Phone video={left.video} poster={left.poster} autoPlay />
          </motion.div>
          <motion.div className="stage__phone stage__phone--right" style={{ x: backX }}>
            <Phone video={right.video} poster={right.poster} autoPlay />
          </motion.div>
          <motion.div className="stage__phone stage__phone--front" style={{ x: frontX }}>
            <Phone video={nakl.video} poster={nakl.poster} autoPlay />
          </motion.div>
          <div className="stage__glow" />
        </motion.div>
      </div>
      <a href="#guidenia" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  )
}
