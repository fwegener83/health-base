// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages: https://fwegener83.github.io/health-base/
export default defineConfig({
  site: 'https://fwegener83.github.io',
  base: '/health-base',
  integrations: [
    starlight({
      title: 'Health Base',
      description: 'Persönliche Wissensbasis zu Ernährung und Gesundheit – mit Quellen und Evidenzeinordnung.',
      defaultLocale: 'root',
      locales: { root: { label: 'Deutsch', lang: 'de' } },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/fwegener83/health-base' },
      ],
      sidebar: [
        { label: 'Start', items: [{ label: 'Über diese Wissensbasis', slug: 'ueber' }] },
        { label: 'Aminosäuren', items: [{ autogenerate: { directory: 'aminosaeuren' } }] },
        { label: 'Fettsäuren', items: [{ autogenerate: { directory: 'fettsaeuren' } }] },
      ],
    }),
  ],
});
