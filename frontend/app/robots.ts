import { MetadataRoute } from 'next';

// ponytail: use env var so staging/prod resolve correctly, fallback to production domain
const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.meetmindai.co.in').replace(/\/$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/login', '/dashboard/', '/app/', '/history', '/actions', '/settings', '/decisions'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/', '/login', '/dashboard/', '/app/', '/history', '/actions', '/settings', '/decisions'],
      },
      {
        userAgent: 'Mediapartners-Google',
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
