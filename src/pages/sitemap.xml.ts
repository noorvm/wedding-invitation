// Built from the data, so a new design or client invitation is listed the
// moment it exists. Image and video entries let the cards and films be found
// in image and video search.
import { templates } from '../data/templates';
import { reels } from '../data/videos';
import { clientPaths } from '../data/agents';
import { SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const today = new Date().toISOString().slice(0, 10);

const url = (loc: string, pri: string, extra = '') =>
  `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pri}</priority>${extra}\n  </url>`;

const video = (r: (typeof reels)[number]) => `
    <video:video>
      <video:thumbnail_loc>${SITE}${r.poster}</video:thumbnail_loc>
      <video:title>${esc(r.title)}: sample invitation video</video:title>
      <video:description>${esc(`A sample ${r.style.toLowerCase()} invitation video in the ${r.title} design.`)}</video:description>
      <video:content_loc>${SITE}${r.src}</video:content_loc>
      <video:duration>${r.seconds}</video:duration>
    </video:video>`;

export const GET = () => {
  const rows = [
    url('/', '1.0'),
    url('/templates/', '0.9'),
    url('/videos/', '0.9', reels.map(video).join('')),
    ...templates.map((t) => url(`/templates/${t.slug}.html`, '0.8', `\n    <image:image>\n      <image:loc>${SITE}/assets/cards/${t.slug}.webp</image:loc>\n    </image:image>`)),
    ...clientPaths().map((c) => url(`/${c}/`, '0.6')),
    url('/llms.txt', '0.3'),
    url('/index.md', '0.3'),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${rows.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
