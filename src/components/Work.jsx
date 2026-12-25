import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Phone from './Phone'
import { apps, categories } from '../data'

function Card({ app, onOpen, index }) {
  const [hover, setHover] = useState(false)
  const ref = useRef(null)

  const tilt = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-y * 8}deg`)
    el.style.setProperty('--ry', `${x * 10}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const reset = () => {
    setHover(false)
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <motion.button
      layout
      ref={ref}
      className={`card ${app.landscape ? 'card--wide' : ''}`}
      style={{ '--accent': app.accent }}
      onPointerEnter={() => setHover(true)}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onFocus={() => setHover(true)}
      onBlur={reset}
      onClick={() => onOpen(app)}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      aria-label={`Play ${app.name} demo`}
    >
      <span className="card__shine" />
      <span className="card__glow" />
      <div className="card__media">
        <Phone video={app.video} poster={app.poster} playing={hover} landscape={app.landscape} />
      </div>
      <div className="card__body">
        <span className="card__cat">{app.cat}</span>
        <h3>{app.name}</h3>
        <p>{app.blurb}</p>
        <span className="card__more">Watch demo <span aria-hidden>→</span></span>
      </div>
    </motion.button>
  )
}

function Modal({ app, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="modal__panel"
        style={{ '--accent': app.accent }}
        initial={{ y: 60, scale: 0.94, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.96, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={app.name}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        <div className={`modal__video ${app.landscape ? 'modal__video--land' : ''}`}>
          <video src={app.video} poster={app.poster} autoPlay controls playsInline loop />
        </div>
        <div className="modal__info">
          <span className="card__cat">{app.cat}</span>
          <h3>{app.name}</h3>
          <p>{app.blurb}</p>
          <ul className="chips">{app.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="modal__note">Recorded on an Android emulator with demo data. Names changed for client privacy.</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Work() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const list = apps.filter((a) => cat === 'All' || a.cat === cat)

  return (
    <section className="work" id="work">
      <div className="container">
        <div className="section-head">
          <p className="kicker">More shipped work</p>
          <h2 className="section-title">Eleven more apps.<br /><span className="grad">Hover to play.</span></h2>
          <p className="section-sub">Client projects across education, health, commerce and kids. Every card is a real build running on demo data.</p>
        </div>
        <div className="filters" role="tablist">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'is-on' : ''} onClick={() => setCat(c)}>
              {cat === c && <motion.span layoutId="pill" className="filters__pill" transition={{ type: 'spring', stiffness: 300, damping: 28 }} />}
              <span>{c}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => <Card key={a.id} app={a} index={i} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{open && <Modal app={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
