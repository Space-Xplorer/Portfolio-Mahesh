'use client'

import { useEffect, useRef } from 'react'

type Point = { x: number; y: number }

const frameInterval = 1000 / 30

function sampleCurve(points: Point[]): Point[] {
  const samples: Point[] = []
  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index]
    const end = points[index + 1]
    const before = points[Math.max(0, index - 1)]
    const after = points[Math.min(points.length - 1, index + 2)]
    const control1 = { x: start.x + (end.x - before.x) / 6, y: start.y + (end.y - before.y) / 6 }
    const control2 = { x: end.x - (after.x - start.x) / 6, y: end.y - (after.y - start.y) / 6 }

    for (let step = 0; step < 20; step += 1) {
      const t = step / 20
      const inverse = 1 - t
      samples.push({
        x: inverse ** 3 * start.x + 3 * inverse ** 2 * t * control1.x + 3 * inverse * t ** 2 * control2.x + t ** 3 * end.x,
        y: inverse ** 3 * start.y + 3 * inverse ** 2 * t * control1.y + 3 * inverse * t ** 2 * control2.y + t ** 3 * end.y,
      })
    }
  }
  samples.push(points.at(-1)!)
  return samples
}

export default function ScrollThread() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvasElement = canvasRef.current
    if (!canvasElement) return
    const renderingContext = canvasElement.getContext('2d', { alpha: true })
    if (!renderingContext) return
    const activeCanvas = canvasElement as HTMLCanvasElement
    const activeContext = renderingContext as CanvasRenderingContext2D

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let activated = window.scrollY > 0
    let lastFrame = 0
    let scale = 1

    function elementPoint(selector: string, side: 'left' | 'right', offset: number): Point | null {
      const element = document.querySelector<HTMLElement>(selector)
      if (!element) return null
      const bounds = element.getBoundingClientRect()
      const x = side === 'left' ? bounds.left + offset : bounds.right - offset
      return { x, y: bounds.top + window.scrollY + Math.min(offset * 2, bounds.height * 0.16) }
    }

    function getPoints(): { points: Point[]; underline: { left: number; right: number; y: number } | null } | null {
      const portrait = document.querySelector<HTMLElement>('.hero__portrait-frame')
      const credit = document.querySelector<HTMLElement>('[data-thread-credit]')
      if (!portrait || !credit) return null

      const portraitBounds = portrait.getBoundingClientRect()
      const creditBounds = credit.getBoundingClientRect()
      const mobile = window.innerWidth <= 760
      const gutter = mobile ? 12 : 24
      const anchors: Array<Point | null> = [
        { x: portraitBounds.left + portraitBounds.width / 2, y: portraitBounds.top + window.scrollY + portraitBounds.height / 2 },
        elementPoint('#work', 'right', gutter),
        elementPoint('.section--capabilities', 'left', gutter),
        elementPoint('#experience', 'right', gutter),
        elementPoint('.section--playground', 'left', gutter),
        elementPoint('.section--about-preview', 'right', gutter),
        elementPoint('#contact', 'left', gutter),
      ]

      const points = anchors.filter((point): point is Point => point !== null)
      const underlineY = creditBounds.bottom + window.scrollY + 4
      points.push({ x: creditBounds.left, y: underlineY }, { x: creditBounds.right, y: underlineY })
      return {
        points,
        underline: { left: creditBounds.left, right: creditBounds.right, y: creditBounds.bottom + 4 },
      }
    }

    function draw(time: number) {
      const bounds = activeCanvas.getBoundingClientRect()
      activeContext.setTransform(scale, 0, 0, scale, 0, 0)
      activeContext.clearRect(0, 0, bounds.width, bounds.height)
      if (!activated || reducedMotion.matches) return

      const layout = getPoints()
      if (!layout) return
      const samples = sampleCurve(layout.points)
      const lengths = [0]
      let totalLength = 0
      for (let index = 1; index < samples.length; index += 1) {
        totalLength += Math.hypot(samples[index].x - samples[index - 1].x, samples[index].y - samples[index - 1].y)
        lengths.push(totalLength)
      }
      if (!totalLength) return

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      const revealedLength = totalLength * progress
      const visible: Point[] = []
      for (let index = 0; index < samples.length && lengths[index] <= revealedLength; index += 1) {
        const point = { x: samples[index].x, y: samples[index].y - window.scrollY }
        visible.push(point)
      }
      if (visible.length > 1) {
        activeContext.beginPath()
        activeContext.moveTo(visible[0].x, visible[0].y)
        for (let index = 1; index < visible.length; index += 1) activeContext.lineTo(visible[index].x, visible[index].y)
        const tipIndex = visible.length - 1
        if (tipIndex + 1 < samples.length && lengths[tipIndex] < revealedLength) {
          const ratio = (revealedLength - lengths[tipIndex]) / (lengths[tipIndex + 1] - lengths[tipIndex] || 1)
          const next = samples[tipIndex + 1]
          const previous = samples[tipIndex]
          const partial = { x: previous.x + (next.x - previous.x) * ratio, y: previous.y + (next.y - previous.y) * ratio - window.scrollY }
          activeContext.lineTo(partial.x, partial.y)
        }
        activeContext.strokeStyle = 'rgba(208, 155, 119, 0.2)'
        activeContext.lineWidth = 1
        activeContext.stroke()
      }

      const spacing = 9
      for (let distance = 0; distance < revealedLength; distance += spacing) {
        let low = 0
        let high = lengths.length - 1
        while (low < high) {
          const middle = Math.floor((low + high) / 2)
          if (lengths[middle] < distance) low = middle + 1
          else high = middle
        }
        const index = Math.max(1, low)
        const before = samples[index - 1]
        const after = samples[index]
        const segmentLength = lengths[index] - lengths[index - 1] || 1
        const ratio = (distance - lengths[index - 1]) / segmentLength
        const x = before.x + (after.x - before.x) * ratio
        const y = before.y + (after.y - before.y) * ratio - window.scrollY
        if (y < -10 || y > window.innerHeight + 10) continue
        const shimmer = 0.34 + (Math.sin(time * 0.004 + distance * 0.11) + 1) * 0.2
        activeContext.beginPath()
        activeContext.fillStyle = `rgba(231, 183, 137, ${shimmer})`
        activeContext.arc(x, y, distance % 63 < 9 ? 1.8 : 1.15, 0, Math.PI * 2)
        activeContext.fill()
      }

      const head = samples[Math.min(samples.length - 1, Math.floor(progress * (samples.length - 1)))]
      const headY = head.y - window.scrollY
      if (headY > -12 && headY < window.innerHeight + 12) {
        activeContext.beginPath()
        activeContext.shadowColor = '#f5c995'
        activeContext.shadowBlur = 14
        activeContext.fillStyle = '#ffe0b2'
        activeContext.arc(head.x, headY, 3, 0, Math.PI * 2)
        activeContext.fill()
        activeContext.shadowBlur = 0
      }

      if (progress >= 0.94 && layout.underline) {
        const reveal = Math.min(1, (progress - 0.94) / 0.06)
        const y = layout.underline.y
        activeContext.beginPath()
        activeContext.moveTo(layout.underline.left, y)
        activeContext.lineTo(layout.underline.left + (layout.underline.right - layout.underline.left) * reveal, y)
        activeContext.strokeStyle = `rgba(231, 183, 137, ${0.55 + Math.sin(time * 0.004) * 0.16})`
        activeContext.lineWidth = 1.8
        activeContext.lineCap = 'round'
        activeContext.shadowColor = '#e7b789'
        activeContext.shadowBlur = 8
        activeContext.stroke()
        activeContext.shadowBlur = 0
      }
    }

    function animate(time: number) {
      frame = 0
      if (time - lastFrame >= frameInterval) {
        draw(time)
        lastFrame = time
      }
      if (activated && !document.hidden && !reducedMotion.matches) frame = window.requestAnimationFrame(animate)
    }

    function schedule() {
      activated ||= window.scrollY > 0
      if (!frame && activated && !document.hidden && !reducedMotion.matches) frame = window.requestAnimationFrame(animate)
      else if (!activated || reducedMotion.matches) draw(0)
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      scale = ratio
      activeCanvas.width = Math.round(window.innerWidth * ratio)
      activeCanvas.height = Math.round(window.innerHeight * ratio)
      activeCanvas.style.width = `${window.innerWidth}px`
      activeCanvas.style.height = `${window.innerHeight}px`
      schedule()
    }

    function visibilityChange() {
      if (document.hidden && frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else schedule()
    }

    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(document.documentElement)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', visibilityChange)
    reducedMotion.addEventListener('change', schedule)
    resize()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', visibilityChange)
      reducedMotion.removeEventListener('change', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} className="scroll-thread" aria-hidden="true" />
}
