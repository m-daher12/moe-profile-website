import { useId, useRef, useState, type MouseEvent } from 'react'
import { ShieldCheck, Network, Cloud, Server, Laptop, Router, LockKeyhole } from 'lucide-react'
import { Ambient } from '../components/Primitives'
import { usePreferences } from '../hooks/usePreferences'

const nodes = [
  {
    id: 'cloud',
    label: 'Cloud infrastructure',
    short: 'CLOUD',
    x: 327,
    y: 94,
    kind: 'cloud',
    description: 'External infrastructure connects through a controlled network boundary.',
    icon: Cloud,
  },
  {
    id: 'router',
    label: 'Edge router',
    short: 'EDGE ROUTER',
    x: 500,
    y: 193,
    kind: 'router',
    description: 'Routes traffic between internal networks and upstream connectivity.',
    icon: Router,
  },
  {
    id: 'core',
    label: 'Core switch',
    short: 'CORE SWITCH',
    x: 170,
    y: 203,
    kind: 'switch',
    description: 'Connects network segments and carries traffic across the switching backbone.',
    icon: Network,
  },
  {
    id: 'firewall',
    label: 'Firewall',
    short: 'SECURITY LAYER',
    x: 335,
    y: 292,
    kind: 'firewall',
    description: 'Applies policies at the boundary between trusted and untrusted networks.',
    icon: ShieldCheck,
  },
  {
    id: 'servers',
    label: 'Internal servers',
    short: 'SERVERS',
    x: 165,
    y: 395,
    kind: 'server',
    description: 'Provides internal services with access limited by network policy.',
    icon: Server,
  },
  {
    id: 'access',
    label: 'Access switch',
    short: 'ACCESS SWITCH',
    x: 500,
    y: 385,
    kind: 'switch',
    description: 'Connects endpoint devices within their assigned network segments.',
    icon: Network,
  },
  {
    id: 'endpoints',
    label: 'Endpoints',
    short: 'ENDPOINTS',
    x: 335,
    y: 485,
    kind: 'endpoint',
    description: 'User devices reach the resources they need through the access layer.',
    icon: Laptop,
  },
]
const edges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
  [2, 4],
  [1, 5],
]

function Device({ kind, selected }: { kind: string; selected: boolean }) {
  const stroke = selected ? '#00ff88' : '#418c68'
  if (kind === 'cloud')
    return (
      <g>
        <path
          d="M-47 4C-64-6-48-25-31-20C-31-47 15-51 25-29C47-35 62-13 49 0L5 25Z"
          fill="#0b2116"
          stroke={stroke}
        />
        <path d="M-38 5L4 27L45 4M4 27V37" fill="none" stroke="#00ff88" opacity=".5" />
        <path d="M-16-9L0-18L17-9L0 0Z" fill="none" stroke="#8bffbd" />
      </g>
    )
  if (kind === 'firewall')
    return (
      <g>
        <path d="M0-43L55-11V30L0 62L-55 30V-11Z" fill="#061a0e" stroke={stroke} />
        <path d="M0-43L55-11L0 21L-55-11ZM0 21V62" fill="#102f1d" stroke={stroke} />
        <path
          d="M0-26L23-13V3C23 16 0 29 0 29S-23 16-23 3V-13Z"
          transform="translate(0 -10)"
          fill="#00ff88"
          fillOpacity=".08"
          stroke="#00ff88"
          strokeWidth="1.5"
        />
        <path d="M-9-9L-2-2L12-16" stroke="#a4ffcb" strokeWidth="2" fill="none" />
        <path d="M-43 17L-11 35M-43 24L-11 42" stroke="#00ff88" opacity=".4" />
        <circle cx="34" cy="20" r="2" fill="#00ff88" />
      </g>
    )
  if (kind === 'server')
    return (
      <g>
        {[18, 0, -18].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M0-37L43-12V9L0 34L-43 9V-12Z" fill="#0a1b11" stroke={stroke} />
            <path d="M0-37L43-12L0 13L-43-12ZM0 13V34" fill="#10251a" stroke={stroke} />
            <path d="M-33 3L-11 16M-33 8L-11 21" stroke="#376d4e" />
            <circle cx="28" cy="7" r="2" fill="#00ff88" />
            <circle cx="21" cy="11" r="2" fill="#00ff88" opacity=".5" />
          </g>
        ))}
      </g>
    )
  if (kind === 'endpoint')
    return (
      <g>
        <path d="M-36-33L16-3V32L-36 2Z" fill="#0d2417" stroke={stroke} />
        <path d="M-30-23L10 0V22L-30-1Z" fill="#00ff88" fillOpacity=".08" stroke="#3c7753" />
        <path
          d="M-36 2L16 32L41 18L-11-12Z"
          transform="translate(0 30)"
          fill="#12291c"
          stroke={stroke}
        />
        <path d="M-10 7V31M-19 37L4 50" stroke="#00ff88" />
        <path d="M-22-12L-17-4L-22-1M-11 5L0 11" stroke="#00ff88" fill="none" />
      </g>
    )
  return (
    <g>
      <path d="M0-31L53 0V18L0 49L-53 18V0Z" fill="#091a10" stroke={stroke} />
      <path d="M0-31L53 0L0 31L-53 0ZM0 31V49" fill="#11271a" stroke={stroke} />
      {kind === 'router' ? (
        <g stroke="#9be8b5" fill="none">
          <path d="M-20 0L20 0M0-13V13M-20 0L-12-5M20 0L12 5M0-13L8-8M0 13L-8 8" />
        </g>
      ) : (
        <g stroke="#6edb9a">
          <path d="M-21-2L-2 9L21-4M-12-8L7 3" fill="none" />
        </g>
      )}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${8 + i * 8} ${33 - i * 4.7}v5l4-2.4v-5z`}
          fill={i === 1 ? '#00ff88' : '#2b6a46'}
        />
      ))}
      <path d="M-40 12L-17 25" stroke="#356648" />
    </g>
  )
}

export default function NetworkScene() {
  const id = useId().replace(/:/g, '')
  const [selected, setSelected] = useState(3)
  const ref = useRef<HTMLDivElement>(null)
  const { reduced } = usePreferences()
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced || !matchMedia('(pointer:fine)').matches || !ref.current) return
    const box = event.currentTarget.getBoundingClientRect()
    ref.current.style.transform = `perspective(1200px) rotateY(${((event.clientX - box.left) / box.width - 0.5) * 5}deg) rotateX(${((event.clientY - box.top) / box.height - 0.5) * -4}deg)`
  }
  const ActiveIcon = nodes[selected].icon
  return (
    <Ambient className="network-scene">
      <div className="network-aura" />
      <div className="network-orbit orbit-one" />
      <div className="network-orbit orbit-two" />
      <div className="network-scene-top">
        <span className="mono">INFRASTRUCTURE, CONNECTED.</span>
        <LockKeyhole size={14} />
      </div>
      <div
        ref={ref}
        className="network-perspective"
        onMouseMove={move}
        onMouseLeave={() => {
          if (ref.current) ref.current.style.transform = ''
        }}
      >
        <svg
          viewBox="0 0 670 580"
          className="network-svg"
          role="group"
          aria-label="Interactive illustrative network. Select a device to learn its purpose."
        >
          <defs>
            <pattern id={`${id}-grid`} width="42" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 12L21 0L42 12L21 24Z" fill="none" stroke="#205c39" strokeWidth=".45" />
            </pattern>
            <radialGradient id={`${id}-fade`}>
              <stop stopColor="white" />
              <stop offset="1" stopColor="black" />
            </radialGradient>
            <mask id={`${id}-mask`}>
              <rect width="670" height="580" fill={`url(#${id}-fade)`} />
            </mask>
            <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect
            y="35"
            width="670"
            height="520"
            fill={`url(#${id}-grid)`}
            mask={`url(#${id}-mask)`}
          />
          <path
            d="M335 30L635 203V406L335 575L35 405V203Z"
            fill="none"
            stroke="#235e3c"
            strokeWidth=".6"
            strokeDasharray="3 8"
          />
          {edges.map(([a, b], i) => {
            const from = nodes[a],
              to = nodes[b]
            const d = `M${from.x} ${from.y + 22} L${to.x} ${to.y + 22}`
            return (
              <g key={i}>
                <path
                  id={`${id}-path-${i}`}
                  d={d}
                  fill="none"
                  stroke="#00ff88"
                  strokeWidth="1"
                  opacity={a === selected || b === selected ? 0.7 : 0.2}
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#00ff88"
                  strokeWidth="4"
                  opacity=".13"
                  filter={`url(#${id}-glow)`}
                />
                <circle
                  r="2.7"
                  fill="#a2ffc8"
                  className="packet"
                  style={{
                    offsetPath: `path('${d}')`,
                    animationDelay: `${i * -0.63}s`,
                    animationDuration: `${3 + (i % 3)}s`,
                  }}
                />
              </g>
            )
          })}
          {nodes.map((node, index) => (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={node.label}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(index)
                }
              }}
              transform={`translate(${node.x} ${node.y})`}
              className={`device ${selected === index ? 'selected' : ''}`}
            >
              <ellipse
                cy="37"
                rx="65"
                ry="28"
                fill="#00ff88"
                opacity={selected === index ? '.07' : '.015'}
              />
              <Device kind={node.kind} selected={selected === index} />
              <text
                y={node.kind === 'endpoint' ? 83 : node.kind === 'server' ? 76 : 75}
                textAnchor="middle"
                fill={selected === index ? '#a1e9bb' : '#7b9c87'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.6"
              >
                {node.short}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="network-detail" aria-live="polite">
        <span className="network-detail-icon">
          <ActiveIcon size={19} />
        </span>
        <div>
          <span className="network-detail-title">{nodes[selected].label}</span>
          <p>{nodes[selected].description}</p>
        </div>
      </div>
      <p className="diagram-note">
        ILLUSTRATIVE TOPOLOGY <span>SELECT A NODE TO EXPLORE</span>
      </p>
    </Ambient>
  )
}
