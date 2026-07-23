import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://website-five-eta-uhuvfiu3gp.vercel.app';
  
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/triagem'],
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
