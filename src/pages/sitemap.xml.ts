import type { APIRoute } from 'astro';
import { courseTracks } from '../data/courses';

const staticPages = [
  '/',
  '/about',
  '/courses',
  '/gallery',
  '/videos',
  '/contact',
];

const coursePages = courseTracks.map((course) => `/courses/${course.slug}`);
const pages = [...staticPages, ...coursePages];

export const GET: APIRoute = ({ site }) => {
  // Configure `site` in astro.config.mjs before production deployment.
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://example.com';

  const urls = pages
    .map(
      (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${path === '/' ? '1.0' : path.startsWith('/courses/') ? '0.7' : '0.8'}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
