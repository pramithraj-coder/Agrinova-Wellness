import { NextResponse } from 'next/server';
import { mainNavigation } from '../../lib/siteData';
import { blogPosts } from '../../lib/content';
import { legalPages } from '../../lib/legalContent';

const baseUrl = 'https://www.agrinovawellness.com';

export function GET() {
  const staticPages = mainNavigation.map((item) => item.href).filter((href) => href !== '/login' && href !== '/register');
  const urls = [...new Set([...staticPages, '/legal', '/sitemap'])];

  const blogUrls = blogPosts.map((post) => `/blog/${post.slug}`);
  const legalUrls = legalPages.map((page) => `/legal/${page.slug}`);

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${[...urls, ...blogUrls, ...legalUrls]
      .map(
        (path) => `<url><loc>${baseUrl}${path}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`
      )
      .join('')}
  </urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}
