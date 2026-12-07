export const site = {
  name: 'Akshaya',
  fullName: 'Gnana Akshaya',
  role: 'Digital Designer',
  location: 'Melbourne, Australia',
  description:
    'Akshaya is a Melbourne-based digital designer creating digital products with purpose and clarity — thoughtful experiences that balance user needs, functionality and visual design.',
  summary:
    'I design digital products with purpose and clarity, creating thoughtful experiences that balance user needs, functionality and visual design.',
  email: 'gnanaaksaya2001@gmail.com',
  phone: '0423 989 107',
  linkedin: 'https://www.linkedin.com/in/gnanaaksaya2001/',
  behance: 'https://www.behance.net/akshaya301',
  skills: [
    'User Research',
    'Motion Design',
    'UI Design',
    'HTML/CSS',
    'Wireframing',
    'Prototyping',
    '3D Modelling',
    'Usability Testing',
    'Social Media Management',
    'Logo Design',
  ],
  tools: [
    'Figma',
    'Adobe XD',
    'Adobe Illustrator',
    'Adobe Photoshop',
    'After Effects',
    'Maya',
    'Cinema 4D',
    'Adobe InDesign',
    'Framer',
  ],
}

/** Netlify Image CDN URL for a file in /public. */
export function cdn(src: string, width: number) {
  if (!src.startsWith('/')) return src
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=80`
}

export function pageMeta(title: string, description: string) {
  const fullTitle = `${title} | ${site.name} — ${site.role}`
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
    ],
  }
}
