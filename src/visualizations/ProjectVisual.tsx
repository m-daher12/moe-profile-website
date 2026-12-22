import { useState } from 'react'
import {
  Cloud,
  ShieldCheck,
  Network,
  Server,
  Laptop,
  Router,
  Database,
  Cctv,
  Monitor,
  LockKeyhole,
  Radio,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { Ambient } from '../components/Primitives'

interface Component {
  id: string
  label: string
  description: string
  icon: LucideIcon
  x: number
  y: number
}
const enterprise: Component[] = [
  {
    id: 'isp',
    label: 'ISP cloud',
    description:
      'A simulated ISP router connects the headquarters and remote branch through the lab’s upstream network.',
    icon: Cloud,
    x: 50,
    y: 14,
  },
  {
    id: 'hq',
    label: 'HQ · FortiGate',
    description:
      'The headquarters firewall applies security policies, NAT, and authentication at the central network boundary.',
    icon: ShieldCheck,
    x: 24,
    y: 37,
  },
  {
    id: 'branch',
    label: 'Branch · FortiGate',
    description:
      'The remote branch firewall connects to headquarters through an IPsec VPN, with FortiToken Mobile MFA for VPN access.',
    icon: ShieldCheck,
    x: 76,
    y: 37,
  },
  {
    id: 'core',
    label: 'Core switch',
    description:
      'The core switching layer supports segmented networks and OSPF routing across the simulated enterprise.',
    icon: Network,
    x: 24,
    y: 63,
  },
  {
    id: 'access',
    label: 'Access switch',
    description: 'Cisco and Linux switching connect branch devices within the appropriate VLANs.',
    icon: Router,
    x: 76,
    y: 63,
  },
  {
    id: 'servers',
    label: 'Internal services',
    description:
      'Internal DNS, automated DHCP, and a secure SFTP server support infrastructure and multi-site file transfers.',
    icon: Server,
    x: 24,
    y: 87,
  },
  {
    id: 'clients',
    label: 'Client devices',
    description:
      'Virtual endpoints exercise connectivity, VLAN isolation, and access to internal services.',
    icon: Laptop,
    x: 76,
    y: 87,
  },
]
const clinic: Component[] = [
  {
    id: 'external',
    label: 'External infrastructure',
    description: 'Two VPS servers formed the external scope of the authorized academic assessment.',
    icon: Cloud,
    x: 50,
    y: 14,
  },
  {
    id: 'vpn',
    label: 'OpenVPN boundary',
    description:
      'Authorized VPN connectivity provided a path to assess internal branch infrastructure.',
    icon: LockKeyhole,
    x: 50,
    y: 40,
  },
  {
    id: 'branch-a',
    label: 'Clinic branch A',
    description:
      'An abstract representation of a clinic branch. Real addresses and identifying infrastructure details are omitted.',
    icon: Network,
    x: 25,
    y: 66,
  },
  {
    id: 'branch-b',
    label: 'Clinic branch B',
    description:
      'Branch isolation and clearer network boundaries were recommended as part of the remediation.',
    icon: ShieldCheck,
    x: 75,
    y: 66,
  },
  {
    id: 'nas',
    label: 'Storage & systems',
    description:
      'Internal mapping included NAS devices and VoIP PBX services. This diagram uses fictional identifiers.',
    icon: Database,
    x: 25,
    y: 89,
  },
  {
    id: 'devices',
    label: 'Internal devices',
    description:
      'IP cameras, routers, and other internal devices informed the segmentation recommendations.',
    icon: Cctv,
    x: 75,
    y: 89,
  },
]
const lab: Component[] = [
  {
    id: 'monitor',
    label: 'Monitoring',
    description:
      'Explore defensive monitoring concepts and the role of tools such as Wazuh in lab environments.',
    icon: Radio,
    x: 50,
    y: 14,
  },
  {
    id: 'linux',
    label: 'Linux workspace',
    description:
      'A Linux environment for hands-on practice, system administration, and command-line learning.',
    icon: Terminal,
    x: 24,
    y: 42,
  },
  {
    id: 'network',
    label: 'Isolated network',
    description:
      'An illustrative boundary separates learning environments from production infrastructure.',
    icon: Network,
    x: 76,
    y: 42,
  },
  {
    id: 'system-a',
    label: 'Practice systems',
    description:
      'Authorized lab systems provide a controlled place to connect theory with observable system behavior.',
    icon: Monitor,
    x: 24,
    y: 76,
  },
  {
    id: 'system-b',
    label: 'Security concepts',
    description:
      'Ongoing practice covers network security, web application assessment, and defensive concepts.',
    icon: ShieldCheck,
    x: 76,
    y: 76,
  },
]
export default function ProjectVisual({
  variant,
  compact = false,
}: {
  variant: 'enterprise' | 'clinic' | 'lab'
  compact?: boolean
}) {
  const components = variant === 'enterprise' ? enterprise : variant === 'clinic' ? clinic : lab
  const [selected, setSelected] = useState(
    variant === 'enterprise' ? 'hq' : variant === 'clinic' ? 'vpn' : 'monitor',
  )
  const item = components.find((x) => x.id === selected) || components[0]
  const pairs =
    variant === 'enterprise'
      ? [
          [0, 1],
          [0, 2],
          [1, 2],
          [1, 3],
          [2, 4],
          [3, 5],
          [4, 6],
        ]
      : variant === 'clinic'
        ? [
            [0, 1],
            [1, 2],
            [1, 3],
            [2, 4],
            [3, 5],
          ]
        : [
            [0, 1],
            [0, 2],
            [1, 2],
            [1, 3],
            [2, 4],
          ]
  return (
    <Ambient className={`project-visual ${variant} ${compact ? 'compact' : ''}`}>
      <div className="visual-topline">
        <span className="mono">
          {variant === 'enterprise'
            ? 'ENTERPRISE NETWORK'
            : variant === 'clinic'
              ? 'SECURITY ASSESSMENT'
              : 'VIRTUAL SECURITY LAB'}
        </span>
        <span className="visual-mode">
          {variant === 'clinic' ? 'Abstract topology' : 'Simulated environment'}
        </span>
      </div>
      <div className="topology">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern
              id={`pattern-${variant}-${compact}`}
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2.5" cy="2.5" r=".12" fill="#4c775c" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill={`url(#pattern-${variant}-${compact})`} />
          {variant === 'clinic' && (
            <rect
              x="8"
              y="53"
              width="84"
              height="45"
              rx="3"
              fill="#00ff88"
              fillOpacity=".015"
              stroke="#288958"
              strokeWidth=".2"
              strokeDasharray="1 1"
            />
          )}
          {pairs.map(([a, b], i) => {
            const from = components[a],
              to = components[b]
            return (
              <g key={i}>
                <path
                  d={`M${from.x} ${from.y}L${to.x} ${to.y}`}
                  stroke="#285e3e"
                  strokeWidth=".3"
                />
                <path
                  className="flow-line"
                  d={`M${from.x} ${from.y}L${to.x} ${to.y}`}
                  stroke="#4aee99"
                  strokeWidth=".35"
                  strokeDasharray="2 18"
                  style={{ animationDelay: `${-i}s` }}
                />
              </g>
            )
          })}
        </svg>
        {variant === 'enterprise' && (
          <span className="vpn-label">
            <LockKeyhole size={10} /> IPsec VPN
          </span>
        )}
        {components.map((node) => {
          const Icon = node.icon
          return (
            <button
              key={node.id}
              className={`topology-node ${selected === node.id ? 'selected' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onClick={() => setSelected(node.id)}
              aria-pressed={selected === node.id}
            >
              <span className="node-box">
                <Icon size={compact ? 21 : 25} strokeWidth={1.4} />
              </span>
              <span>{node.label}</span>
            </button>
          )
        })}
      </div>
      <div className="topology-detail" aria-live="polite">
        <span className="detail-dot" />
        <div>
          <strong>{item.label}</strong>
          <p>{item.description}</p>
        </div>
      </div>
    </Ambient>
  )
}
