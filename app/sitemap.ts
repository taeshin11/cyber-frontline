import { MetadataRoute } from 'next'
import incidents from '@/public/data/incidents.json'

interface Incident {
  id: string
  date: string
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://cyber-frontline.vercel.app'
  const incidentPages = incidents.map((i: Incident) => ({
    url: `${base}/incident/${i.id}`,
    lastModified: new Date(i.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  return [
    { url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${base}/heatmap`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    ...incidentPages,
  ]
}
