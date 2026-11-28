import { useEffect, useRef } from 'react'

interface FlowingCanvasProps {
  tokens: string[]
  colors: string[]
}

interface Item {
  text: string
  x: number
  y: number
  speed: number
  color: string
  trail: number
}

interface Layer {
  size: number
  alphaMin: number
  alphaMax: number
  speedMin: number
  speedMax: number
  count: number
  trailMax: number
}

const LAYERS: Layer[] = [
  { size: 10, alphaMin: 0.06, alphaMax: 0.11, speedMin: 0.15, speedMax: 0.35, count: 28, trailMax: 0 },
  { size: 12.5, alphaMin: 0.14, alphaMax: 0.22, speedMin: 0.5, speedMax: 1.1, count: 16, trailMax: 3 },
]

const rand = (a: number, b: number) => a + Math.random() * (b - a)

export default function FlowingCanvas({ tokens, colors }: FlowingCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || tokens.length === 0 || colors.length === 0) return

    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
    let w = 0
    let h = 0
    let raf = 0
    let layers: Item[][] = []

    const build = () =>
      LAYERS.map((l) =>
        Array.from({ length: l.count }, () => ({
          text: pick(tokens),
          x: rand(0, w),
          y: rand(0, h),
          speed: rand(l.speedMin, l.speedMax),
          color: pick(colors),
          trail: l.trailMax > 0 ? 2 + Math.floor(Math.random() * (l.trailMax - 1)) : 0,
        })),
      )

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layers = build()
      if (reduce) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      LAYERS.forEach((l, i) => {
        ctx.font = `${l.size}px ui-monospace, monospace`
        ctx.textBaseline = 'middle'
        for (const it of layers[i]) {
          const base = (l.alphaMin + l.alphaMax) / 2
          ctx.fillStyle = it.color
          for (let t = 0; t <= it.trail; t++) {
            ctx.globalAlpha = Math.max(base * (1 - t * 0.3), 0.02)
            ctx.fillText(it.text, it.x - t * (l.size * it.text.length * 0.7 + 8), it.y)
          }
        }
      })
      ctx.globalAlpha = 1
    }

    const tick = () => {
      for (const layer of layers) {
        for (const it of layer) {
          it.x += it.speed
          if (it.x - 200 > w) {
            it.x = -40
            it.y = rand(0, h)
            it.text = pick(tokens)
          }
        }
      }
      draw()
      raf = requestAnimationFrame(tick)
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = mq.matches

    resize()
    window.addEventListener('resize', resize)
    if (reduce) draw()
    else raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [tokens, colors])

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    />
  )
}
