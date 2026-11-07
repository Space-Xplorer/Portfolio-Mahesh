'use client'

import { useEffect, useId, useRef } from 'react'

const DURATION_MS = 2500
const FADE_MS = 400
const SPACING = 6
const TAIL_LENGTH = 156
const BASE_RADIUS = 3.2
const BULGE = 1.2

export default function HeroSnake() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const dotsRef = useRef<SVGGElement>(null)
  const gradientId = useId().replace(/:/g, '')

  useEffect(() => {
    const svg = svgRef.current
    const path = pathRef.current
    const dots = dotsRef.current
    if (!svg || !path || !dots) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let fadeTimer = 0
    let completed = false
    let running = false
    let startStamp = 0
    let elapsed = 0

    function heroElement() {
      return document.getElementById('hero')
    }

    function underline() {
      return heroElement()?.querySelector<HTMLElement>('.hero__underline') ?? null
    }

    function showUnderline() {
      underline()?.classList.add('is-visible')
    }

    function clearDots() {
      dots?.replaceChildren()
      if (dots) dots.style.opacity = '0'
    }

    function placeSvg() {
      const hero = heroElement()
      if (!hero || !svg) return false
      svg.style.position = 'absolute'
      svg.style.top = `${hero.offsetTop}px`
      svg.style.left = `${hero.offsetLeft}px`
      svg.style.width = `${hero.offsetWidth}px`
      svg.style.height = `${hero.offsetHeight}px`
      return true
    }

    function measurePath() {
      const hero = heroElement()
      const start = hero?.querySelector<HTMLElement>('.hero__headshot')
      const end = underline()
      if (!hero || !start || !end || !path) return false
      const heroBox = hero.getBoundingClientRect()
      const startBox = start.getBoundingClientRect()
      const endBox = end.getBoundingClientRect()
      const x1 = startBox.left + startBox.width / 2 - heroBox.left
      const y1 = startBox.bottom - heroBox.top - 6
      const x2 = endBox.left - heroBox.left
      const y2 = endBox.top + endBox.height / 2 - heroBox.top
      const drop = Math.max(36, Math.abs(y1 - y2) * 0.35)
      path.setAttribute('d', `M ${x1} ${y1} C ${x1 - drop} ${y1 + drop}, ${x2 + drop} ${y2 - drop}, ${x2} ${y2}`)
      return path.getTotalLength() > 1
    }

    function paint(progress: number) {
      if (!path || !dots) return
      const length = path.getTotalLength()
      if (length <= 1) return
      const travelStart = Math.min(TAIL_LENGTH, length)
      const head = travelStart + (length - travelStart) * progress
      const samples: number[] = []
      for (let distance = head; distance >= head - TAIL_LENGTH; distance -= SPACING) {
        if (distance < 0) break
        samples.push(distance)
      }
      const count = samples.length
      while (dots.childNodes.length > count) dots.removeChild(dots.lastChild!)
      samples.forEach((distance, index) => {
        const point = path.getPointAtLength(distance)
        const taper = count <= 1 ? 1 : 1 - index / (count - 1)
        const radius = BASE_RADIUS * (1 + BULGE * taper)
        let drop = dots.childNodes[index] as SVGEllipseElement | undefined
        if (!drop) {
          drop = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse')
          drop.setAttribute('fill', `url(#${gradientId})`)
          dots.appendChild(drop)
        }
        drop.setAttribute('cx', point.x.toFixed(2))
        drop.setAttribute('cy', point.y.toFixed(2))
        drop.setAttribute('rx', (radius * (0.72 + 0.28 * taper)).toFixed(2))
        drop.setAttribute('ry', (radius * (0.85 + 0.9 * taper)).toFixed(2))
      })
      dots.style.opacity = '1'
    }

    function finish() {
      if (completed || !dots) return
      completed = true
      running = false
      cancelAnimationFrame(frame)
      dots.style.transition = `opacity ${FADE_MS}ms linear`
      dots.style.opacity = '0'
      showUnderline()
      fadeTimer = window.setTimeout(() => {
        clearDots()
      }, FADE_MS)
    }

    function tick(now: number) {
      if (completed || document.hidden) {
        running = false
        return
      }
      if (!startStamp) startStamp = now - elapsed
      elapsed = now - startStamp
      const progress = Math.min(1, elapsed / DURATION_MS)
      paint(progress)
      if (progress >= 1) {
        finish()
        return
      }
      frame = requestAnimationFrame(tick)
    }

    function start() {
      if (completed || running || document.hidden) return
      if (reduced.matches || !placeSvg() || !measurePath()) {
        placeSvg()
        clearDots()
        showUnderline()
        completed = true
        return
      }
      running = true
      startStamp = 0
      frame = requestAnimationFrame(tick)
    }

    function onVisibility() {
      if (completed) return
      if (document.hidden) {
        cancelAnimationFrame(frame)
        running = false
        return
      }
      startStamp = 0
      start()
    }

    function onResize() {
      placeSvg()
      if (!measurePath()) {
        if (!completed) {
          cancelAnimationFrame(frame)
          running = false
          completed = true
        }
        clearDots()
        showUnderline()
        return
      }
      if (completed) {
        clearDots()
        showUnderline()
        return
      }
      if (running) paint(Math.min(1, elapsed / DURATION_MS))
    }

    start()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)

    return () => {
      completed = true
      running = false
      cancelAnimationFrame(frame)
      window.clearTimeout(fadeTimer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [gradientId])

  return (
    <svg ref={svgRef} className="hero-snake" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-accent-2)" />
        </linearGradient>
      </defs>
      <path ref={pathRef} fill="none" />
      <g ref={dotsRef} />
    </svg>
  )
}
