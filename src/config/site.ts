export const site = {
  title: 'Mohammad Daher | Networking & Security Engineer',
  description:
    'Networking and security engineer based in Lebanon. Explore Mohammad Daher’s work in enterprise networks, cybersecurity, and secure infrastructure.',
  // Set VITE_SITE_URL when your public GitHub Pages URL or custom domain is confirmed.
  url: '',
  cvPath: 'documents/Mohammad_Daher_CV.pdf',
  cvPreviewPath: 'documents/Mohammad_Daher_CV-preview.png',
  socialImagePath: 'social-card.png',
  githubUsername: 'm-daher12',
} as const

export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
