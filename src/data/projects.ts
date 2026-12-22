export interface Project {
  id: string
  title: string
  subtitle: string
  role: string
  type: string
  date: string
  institution?: string
  category: 'Networking' | 'Security' | 'Learning'
  technologies: string[]
  summary: string
  contributions: string[]
  takeaways: string[]
  githubUrl?: string
  visual: 'enterprise' | 'clinic' | 'lab'
}
export const projects: Project[] = [
  {
    id: 'enterprise',
    title: 'Connected branches.\nOne secure architecture.',
    subtitle: 'Multi-Branch Enterprise Network Lab',
    role: 'Network Engineer',
    type: 'Self-directed project',
    date: 'August 2026',
    category: 'Networking',
    visual: 'enterprise',
    technologies: ['GNS3', 'Cisco IOS', 'FortiGate', 'IPsec', 'OSPF', 'Linux'],
    summary:
      'A virtualized enterprise network connecting two branches through encrypted tunnels, segmented infrastructure, and layered security controls.',
    contributions: [
      'Designed a two-branch topology with Hub-and-Spoke IPsec VPN connectivity and OSPF dynamic routing.',
      'Implemented VLAN segmentation, automated DHCP, and an internal DNS server.',
      'Configured FortiGate policies, NAT, security profiles, and authentication.',
      'Secured VPN access with MFA using FortiToken Mobile.',
      'Simulated ISP connectivity and built the switching infrastructure with Cisco and Linux switches.',
      'Hardened core devices, deployed a secure SFTP server, and validated the environment through security assessment and advanced troubleshooting.',
    ],
    takeaways: [
      'Routing, segmentation, and firewall policy need to be considered together.',
      'Virtualization makes complex infrastructure repeatable and easier to inspect.',
      'Reliable connectivity depends on both careful design and systematic troubleshooting.',
    ],
  },
  {
    id: 'clinic',
    title: 'A clearer view.\nA stronger security boundary.',
    subtitle: 'Secure Private Clinic Network',
    role: 'Penetration Tester',
    type: 'Academic project',
    institution: 'Beirut Arab University',
    date: 'January — June 2026',
    category: 'Security',
    visual: 'clinic',
    technologies: ['OpenVPN', 'Network Assessment', 'Segmentation', 'Security Reporting'],
    summary:
      'An authorized academic assessment of external and internal infrastructure in a multi-branch healthcare network, with a focus on actionable remediation.',
    contributions: [
      'Assessed two external Contabo VPS servers and internal infrastructure through OpenVPN.',
      'Identified open DNS resolvers, missing anti-framing headers, and exposed root SSH access.',
      'Mapped network infrastructure including routers, NAS devices, IP cameras, and VoIP PBX servers.',
      'Recommended network segmentation, VLAN isolation, and disabling legacy clear-text protocols.',
      'Documented security findings and remediation recommendations.',
    ],
    takeaways: [
      'A useful assessment connects findings to understandable remediation.',
      'Clear network boundaries reduce unnecessary access between systems.',
      'Secure configuration matters across both public-facing and internal infrastructure.',
    ],
  },
  {
    id: 'labs',
    title: 'Always curious.\nAlways building.',
    subtitle: 'Cybersecurity Hands-on Labs',
    role: 'Independent learner',
    type: 'Continuous professional development',
    date: 'Ongoing',
    category: 'Learning',
    visual: 'lab',
    technologies: ['Hack The Box', 'Kali Linux', 'Wazuh', 'Wireshark'],
    summary:
      'Continuous hands-on learning through Hack The Box and personal lab environments, exploring network security, web application assessment, and defensive concepts.',
    contributions: [
      'Practice security concepts in isolated, authorized learning environments.',
      'Explore network and web application security through hands-on labs.',
      'Develop familiarity with defensive security and monitoring concepts.',
    ],
    takeaways: [
      'Practical labs connect theory to observable system behavior.',
      'Defensive context helps make security findings more meaningful.',
      'Continuous learning is part of the engineering process.',
    ],
  },
]
