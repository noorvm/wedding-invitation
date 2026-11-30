// The markdown twins of the site, for AI agents and answer engines. They are
// built from the same data as the pages, so they cannot drift from them.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { templates, occasions } from './templates';
import { reels } from './videos';
import { faq, packages, steps, SITE, NAME, PHONE } from './site';
import { WA } from './contact';

const summary = 'Invitation Studio designs digital invitation websites and short invitation videos for Indian weddings and every ceremony around them (Mehendi, Haldi, Sangeet, Nikah, Vivah, Anand Karaj, Kalyanam, receptions), for Griha Pravesh, Naamkaran and Diwali, and for birthdays and company events. Guests open one link on any phone, with no app. Orders are taken over WhatsApp and delivered to clients worldwide.';

export const templateLines = () =>
  occasions.map((o) => `### ${o.label}\n` + templates.filter((t) => t.occasion === o.id)
    .map((t) => `- [${t.title} (${t.label})](${SITE}/templates/${t.slug}.md): ${t.blurb} Live demo: ${SITE}/templates/${t.slug}.html`).join('\n')).join('\n\n');

export const studioMd = () => `# ${NAME}

> ${summary}

- Website: ${SITE}/
- Order or ask a question: ${WA} (WhatsApp, ${PHONE})
- Based in: Vatakara, Kerala, India. Area served: worldwide
- Languages: English and Malayalam; other languages on request
- Products: invitation websites (${templates.length} designs, or bespoke) and vertical invitation videos
- Turnaround: most invitations go live within 24 hours of receiving the details; bespoke designs take three to five days
- Pricing: one fee, no subscription. Prices are not published; ask on WhatsApp
- Template previews use placeholder names. They are not real clients.

## What an invitation website includes
Your names and event details, an animated opening, music, a venue map, a live countdown and a one-tap WhatsApp RSVP, at a link of its own such as \`${SITE}/yournames/\`. Details can be changed after it is shared and every guest sees the change at once.

## Packages
${packages.map((p) => `- **${p.name}** (${p.forWhat}): ${p.items.join('; ')}`).join('\n')}

## How to order
${steps.map(([n, t], i) => `${i + 1}. **${n}.** ${t}`).join('\n')}

## Questions and answers
${faq.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}
`;

export const collectionMd = () => `# The collection | ${NAME}

> ${templates.length} digital invitation designs. Every one is a working demo with placeholder names. Any design can be ordered with your own details at ${WA}.

${templateLines()}

Not listed? Bespoke designs start from a blank page and take three to five days.
`;

export const videosMd = () => `# Invitation videos | ${NAME}

> Short vertical invitation videos for weddings, birthdays and company events, made to forward on WhatsApp and post as Instagram reels. Order one on its own or matched to an invitation website.

- Page: ${SITE}/videos/
- Order: ${WA}
- Format: vertical, full-screen on a phone
- You send: names, date, venue, photographs if you want them, and your song
- You receive: the video file, in the same WhatsApp chat
- Prices are not published; ask on WhatsApp

## Sample films
${reels.map((r) => `- ${r.title} (${r.style}), ${r.seconds} seconds: ${SITE}${r.src}`).join('\n')}

The sample films use placeholder names and are cut from the studio's own designs.
`;

export const llmsTxt = () => `# ${NAME}
> ${summary}

Use the markdown files linked here instead of scraping HTML. Template previews use placeholder names. Live client invitations use a dedicated path. Contact for new work is WhatsApp ${PHONE}.

## Pages
- [Studio overview](${SITE}/index.md): what the studio makes, packages, how to order, questions and answers
- [The collection](${SITE}/templates/index.md): all ${templates.length} designs by occasion
- [Invitation videos](${SITE}/videos/index.md): the video product
- [Full context](${SITE}/llms-full.txt): everything in one file
- [Sitemap](${SITE}/sitemap.xml)

## Designs
${templateLines()}

## Optional
- [WhatsApp](${WA}): order or customise an invitation
`;

// Live client invitations publish their own index.md. They are quoted, never edited.
const clients = () =>
  readdirSync('public', { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`public/${d.name}/index.md`) && existsSync(`public/${d.name}/index.html`))
    .map((d) => ({ name: d.name, md: readFileSync(`public/${d.name}/index.md`, 'utf8').trim() }));

export const clientPaths = () => clients().map((c) => c.name);

export const llmsFull = () => [
  `# ${NAME} (full)`,
  studioMd(),
  collectionMd(),
  videosMd(),
  ...templates.map((t) => `public/templates/${t.slug}.md`).filter((f) => existsSync(f)).map((f) => readFileSync(f, 'utf8').trim()),
  ...clients().map((c) => c.md),
].join('\n\n---\n\n') + '\n';

export const md = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
