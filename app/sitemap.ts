import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ase-voxflow.netlify.app';
  const routes = [
    '',
    '/platform',
    '/solutions',
    '/marketplace',
    '/resources',
    '/company',
    '/privacy',
    '/security',
    '/terms',
    '/app/canvas',
    '/app/vendor-onboarding',
    '/app/approvals',
    '/app/vendors',
    '/app/voice',
    '/pages',
  ];
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith('/app') ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/app') ? 0.7 : 0.8,
  }));
}
