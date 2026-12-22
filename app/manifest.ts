import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Creative Networks',
    short_name: 'Creative Networks',
    description: 'Websites, apps and business systems, from the Middle East to Europe.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3EDE3',
    theme_color: '#C6FF00',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
