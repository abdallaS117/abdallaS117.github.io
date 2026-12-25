import { useEffect, useRef } from 'react'

// A phone frame that plays a muted, looping demo when `playing` is true (or always with `autoPlay`).
export default function Phone({ video, poster, playing, autoPlay, landscape, className = '', style }) {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v || autoPlay) return
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [playing, autoPlay])

  // Only start autoplaying videos once they scroll into view.
  useEffect(() => {
    const v = ref.current
    if (!v || !autoPlay) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [autoPlay])

  return (
    <div className={`phone ${landscape ? 'phone--land' : ''} ${className}`} style={style}>
      <div className="phone__screen">
        <video ref={ref} src={video} poster={poster} muted loop playsInline preload={autoPlay ? 'auto' : 'metadata'} />
      </div>
      <span className="phone__island" />
    </div>
  )
}
