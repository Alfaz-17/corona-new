import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Corona Marine Parts | Marine Automation & Ship Spare Parts Supplier',
    short_name: 'Corona Marine',
    description:
      'Supplier and exporter of inspected new, unused surplus, and used marine automation, engine alarms, fire detection, ODME, and ship spare parts from Bhavnagar, near Alang, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0E2A47',
    theme_color: '#0E2A47',
    categories: ['business', 'industrial', 'marine'],
    icons: [
      {
        src: '/logo.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
