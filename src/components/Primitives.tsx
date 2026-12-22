import { motion, useInView } from 'motion/react'
import { useRef, type ReactNode, type MouseEvent, type CSSProperties } from 'react'
import { usePreferences } from '../hooks/usePreferences'

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`logo ${small ? 'logo-small' : ''}`} aria-label="MD.">
      <svg viewBox="0 0 72 36" aria-hidden="true">
        <path
          d="M1 31V5h5l9 15L24 5h5v26h-6V16l-8 13-8-13v15zm36 0V5h10c18 0 18 26 0 26zm6-6h4c10 0 10-14 0-14h-4z"
          fill="currentColor"
        />
        <circle cx="67" cy="28" r="4" fill="#00ff88" />
      </svg>
    </span>
  )
}
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const { reduced } = usePreferences()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </Reveal>
  )
}
export function Ambient({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '100px' })
  const { reduced } = usePreferences()
  return (
    <div ref={ref} className={`ambient ${className}`} data-animated={inView && !reduced}>
      {children}
    </div>
  )
}
export function MagneticLink({
  children,
  className = '',
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { reduced } = usePreferences()
  const ref = useRef<HTMLAnchorElement>(null)
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    if (ref.current)
      ref.current.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * 0.08}px, ${(event.clientY - box.top - box.height / 2) * 0.14}px)`
  }
  return (
    <a
      ref={ref}
      {...props}
      className={`button ${className}`}
      onMouseMove={move}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = ''
      }}
    >
      {children}
    </a>
  )
}
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { reduced } = usePreferences()
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !matchMedia('(pointer:fine)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    e.currentTarget.style.setProperty('--light-x', `${x * 100}%`)
    e.currentTarget.style.setProperty('--light-y', `${y * 100}%`)
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${(y - 0.5) * -2.5}deg) rotateY(${(x - 0.5) * 2.5}deg)`
  }
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={move}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = ''
      }}
      style={{ '--light-x': '50%', '--light-y': '50%' } as CSSProperties}
    >
      {children}
    </div>
  )
}
