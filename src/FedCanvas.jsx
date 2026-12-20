import { useEffect, useRef, useState } from 'react'

const N = 7
const PHASES = [['Training locally', 1800], ['Sending updates', 1500], ['Averaging', 800], ['Sharing the global model', 1500]]
const TOTAL = PHASES.reduce((a, p) => a + p[1], 0)
const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const clamp = v => Math.max(0, Math.min(1, v))

export default function FedCanvas() {
  const ref = useRef(null)
  const off = useRef(new Set())
  const [info, setInfo] = useState({ round: 1, phase: PHASES[0][0], online: N })

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = Array.from({ length: N }, () => Array.from({ length: 6 }, () => ({ a: Math.random() * 6.28, r: Math.random(), s: 0.4 + Math.random() })))
    const css = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim()
    const t0 = performance.now()
    let w = 0, h = 0, raf = 0, pts = [], hover = -1, key = ''

    const layout = () => {
      const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1
      w = r.width; h = r.height
      cv.width = w * d; cv.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const R = Math.min(w, h) * 0.36
      pts = Array.from({ length: N }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / N + 0.3
        return { x: w / 2 + Math.cos(a) * R * 1.05, y: h / 2 + Math.sin(a) * R * 0.95 }
      })
    }

    const draw = now => {
      const ms = now - t0, loop = ms % TOTAL, s = Math.min(w, h) / 420
      let pi = 0, acc = 0
      while (loop >= acc + PHASES[pi][1]) acc += PHASES[pi++][1]
      const p = (loop - acc) / PHASES[pi][1]
      const [violet, mint, amber, line, text] = ['--violet', '--mint', '--amber', '--line', '--text'].map(css)
      const c = { x: w / 2, y: h / 2 }
      const live = i => !off.current.has(i)
      ctx.clearRect(0, 0, w, h)

      ctx.lineWidth = 1
      pts.forEach((q, i) => {
        ctx.globalAlpha = live(i) ? 1 : 0.3
        ctx.strokeStyle = line
        ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(c.x, c.y); ctx.stroke()
      })

      pts.forEach((q, i) => {
        const on = live(i)
        ctx.globalAlpha = on ? 1 : 0.35
        ctx.strokeStyle = line; ctx.setLineDash([3, 4])
        ctx.beginPath(); ctx.arc(q.x, q.y, 27 * s, 0, 6.29); ctx.stroke(); ctx.setLineDash([])
        ctx.fillStyle = text
        dots[i].forEach(d => {
          const a = d.a + (now / 1500) * d.s * (pi === 0 && on ? 1 : 0.1)
          ctx.globalAlpha = on ? 0.55 : 0.2
          ctx.beginPath(); ctx.arc(q.x + Math.cos(a) * d.r * 20 * s, q.y + Math.sin(a) * d.r * 20 * s, 1.6 * s, 0, 6.29); ctx.fill()
        })
        ctx.globalAlpha = on ? 1 : 0.5
        ctx.beginPath(); ctx.arc(q.x, q.y, 8 * s, 0, 6.29)
        if (on) { ctx.fillStyle = mint; ctx.fill() } else { ctx.strokeStyle = line; ctx.stroke() }
        if (hover === i) { ctx.strokeStyle = mint; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.x, q.y, 13 * s, 0, 6.29); ctx.stroke(); ctx.lineWidth = 1 }
        if (on && pi === 0) {
          ctx.strokeStyle = mint; ctx.beginPath()
          ctx.arc(q.x, q.y, 13 * s, now / 300 + i, now / 300 + i + 2); ctx.stroke()
        }
      })

      ctx.shadowBlur = 12 * s
      pts.forEach((q, i) => {
        if (!live(i)) return
        let u = -1, col = mint
        if (pi === 1) u = ease(clamp((p - i * 0.04) / 0.6))
        if (pi === 3) { u = 1 - ease(clamp((p - i * 0.04) / 0.6)); col = amber }
        if (u < 0 || u === 0 || u === 1) return
        ctx.shadowColor = col; ctx.fillStyle = col; ctx.globalAlpha = 1
        ctx.beginPath(); ctx.arc(c.x + (q.x - c.x) * u, c.y + (q.y - c.y) * u, 3.5 * s, 0, 6.29); ctx.fill()
      })
      ctx.shadowBlur = 0

      ctx.globalAlpha = 1
      const ring = pi === 2 ? p : (now % 2400) / 2400
      ctx.strokeStyle = violet; ctx.globalAlpha = (1 - ring) * 0.7
      ctx.beginPath(); ctx.arc(c.x, c.y, (15 + ring * 28) * s, 0, 6.29); ctx.stroke()
      ctx.globalAlpha = 1; ctx.fillStyle = pi === 3 ? amber : violet
      ctx.beginPath(); ctx.arc(c.x, c.y, 15 * s, 0, 6.29); ctx.fill()

      const round = Math.floor(ms / TOTAL) + 1, online = N - off.current.size
      const k = `${round}|${pi}|${online}`
      if (k !== key) { key = k; setInfo({ round, phase: PHASES[pi][0], online }) }
    }

    const loop = now => { draw(now); raf = requestAnimationFrame(loop) }
    const still = () => draw(t0 + TOTAL * 0.42)
    const at = e => {
      const r = cv.getBoundingClientRect(), s = Math.min(w, h) / 420
      return pts.findIndex(q => Math.hypot(q.x - (e.clientX - r.left), q.y - (e.clientY - r.top)) < 20 * s)
    }
    const move = e => { hover = at(e); cv.style.cursor = hover >= 0 ? 'pointer' : 'default'; if (reduce) still() }
    const click = e => {
      const i = at(e)
      if (i < 0) return
      if (off.current.has(i)) off.current.delete(i)
      else if (off.current.size < N - 1) off.current.add(i)
      if (reduce) still()
    }

    layout()
    const ro = new ResizeObserver(() => { layout(); if (reduce) still() })
    ro.observe(cv)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerleave', () => { hover = -1 })
    cv.addEventListener('click', click)
    const mo = new MutationObserver(() => reduce && still())
    mo.observe(document.documentElement, { attributes: true })
    if (reduce) still(); else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); cv.removeEventListener('pointermove', move); cv.removeEventListener('click', click) }
  }, [])

  return (
    <figure className="fed">
      <canvas ref={ref} role="img" aria-label="Animation of federated learning: seven clients train on private data and send only model updates to a central server." />
      <figcaption>
        <strong>Round {info.round}: {info.phase}</strong>
        <span>{info.online} of {N} clients online. Click a node to take it offline.</span>
      </figcaption>
    </figure>
  )
}
