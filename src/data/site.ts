// Facts about the studio that more than one page states. They are written once
// here so the page, the JSON-LD and the llms files can never disagree.

export const SITE = 'https://invitationstudio.online';
export const NAME = 'Invitation Studio';
export const PHONE = '+91 96458 96622';

export const faq: [string, string][] = [
  ['What is a digital invitation website?', 'A personal web page for your event, with your names, the schedule, a venue map, music, a live countdown and an RSVP button. It opens from one link that you share on WhatsApp, Instagram, email or text.'],
  ['Which events do you design for?', 'Weddings of every tradition, engagements, save-the-dates, receptions, anniversaries, baby showers, housewarmings, birthdays, and company events such as conferences, launches and gala dinners.'],
  ['Do you work with clients outside India?', 'Yes. Everything is ordered and delivered online, so we design for couples, families and companies anywhere in the world. The invitation is written in English by default and other languages are available on request.'],
  ['How fast will it be ready?', 'Most invitations go live within 24 hours of receiving your names, dates, venue, photographs and music. Bespoke designs take three to five days.'],
  ['Can I change details after it is shared?', 'Yes. Your guests opened a link, not a file, so a new time, a moved venue or extra photographs are visible to everyone at once. Nothing needs to be sent again.'],
  ['Do guests need to install anything?', 'No. It opens in any phone browser and is tested in WhatsApp’s in-app browser, Safari and Chrome.'],
  ['How does RSVP work?', 'A one-tap button opens WhatsApp with the reply already written. You collect answers in a chat you already use, with no forms, logins or spreadsheets.'],
  ['Do you also make invitation videos?', 'Yes. We make short vertical invitation videos, sized for WhatsApp status and Instagram reels, on their own or matched to your invitation website.'],
  ['How long does the link stay live?', 'At least a year after your event, so it doubles as a keepsake. Longer on request.'],
  ['How do I order?', 'Message us on WhatsApp with the design you like and your event details. We send a private preview, and when you approve it the link is yours to share.'],
];

// Packages intentionally carry no prices — see CLAUDE.md rule 5.
export const packages = [
  { name: 'Essential', forWhat: 'A single event', items: ['Any design from the collection', 'Opener, music, venue map and countdown', 'Up to 8 photographs', 'One-tap WhatsApp RSVP', 'Live within 24 hours'] },
  { name: 'Signature', forWhat: 'Multi-day weddings', items: ['Everything in Essential', 'A page for each event of the wedding', 'Separate pages per guest group', 'Love-story timeline, up to 30 photographs', 'Custom colours and typography', 'Save-the-date teaser included'] },
  { name: 'Bespoke', forWhat: 'From a blank page', items: ['Original design and illustration', 'Custom animation sequence', 'Your own domain', 'Unlimited photographs and events', 'Guest-list management', 'Priority support'] },
];

export const steps: [string, string][] = [
  ['You message us', 'Tell us the event and the design you like, or describe what you have in mind. One WhatsApp message is enough to start.'],
  ['You send the details', 'Names, dates, venue, photographs and a song, in the same chat. There is nothing to fill in and no account to make.'],
  ['We build and you preview', 'We write the page, place the map and tune the colours, then send you a private link to check on your own phone.'],
  ['You share one link', 'Approve it and it is yours to send anywhere. If a time or a venue changes later, we update the same link.'],
];
