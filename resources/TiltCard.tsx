import { useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Max rotation in degrees. */
  maxTilt?: number
  /** Scale applied while hovering. */
  hoverScale?: number
  /** Show a radial glare following the pointer. */
  glare?: boolean
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  hoverScale = 1.03,
  glare = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const [hover, setHover] = useState(false)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setRot({ x: -ny * maxTilt * 2, y: nx * maxTilt * 2 })
    setPos({ x: (nx + 0.5) * 100, y: (ny + 0.5) * 100 })
  }

  const onLeave = () => {
    setHover(false)
    setRot({ x: 0, y: 0 })
  }

  const style: CSSProperties = {
    transform: `perspective(1200px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${hover ? hoverScale : 1})`,
    transition: hover ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
    transformStyle: 'preserve-3d',
    willChange: 'transform',
    position: 'relative',
  }

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            opacity: hover ? 1 : 0,
            transition: 'opacity 0.3s ease',
            background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.25), transparent 55%)`,
          }}
        />
      )}
    </div>
  )
}
