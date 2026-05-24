import { NextResponse } from 'next/server';

const content = `User-agent: *
Allow: /
Sitemap: https://www.agrinovawellness.com/sitemap.xml
`;

export function GET() {
  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}
