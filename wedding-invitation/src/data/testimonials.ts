/* ------------------------------------------------------------
   The guestbook.

   These are shown to real couples deciding whether to hire you.

   Entries below are marked `demo: true`, which puts a small "Sample"
   label on the card so no visitor mistakes them for real endorsements.
   The names are the same placeholder couples used across the template
   demos — deliberately, so nothing here reads as a real client.

   When a real client sends you words:
     1. replace quote / names / event / place / design
     2. delete the `demo: true` line
   The "Sample" label and the notice under the heading disappear on
   their own once no demo entries are left.

   Shape:
     quote    what they said, verbatim. One or two sentences reads best.
     names    who said it, e.g. 'Nisam & Sumayya'
     event    what it was for, e.g. 'Wedding reception'
     place    where, e.g. 'Vatakara, Kerala'
     design   the template they used (optional) — shows as a caption
     href     link to their live invitation (optional, only if public)
     demo     true while this is placeholder copy
   ------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  names: string;
  event: string;
  place: string;
  design?: string;
  href?: string;
  demo?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'We sent one link to four hundred people and my mother still cannot believe there was nothing to print.',
    names: 'Aman & Zoya',
    event: 'Nikah',
    place: 'Hyderabad',
    design: 'Emerald & Gold',
    demo: true,
  },
  {
    quote: 'The venue changed nine days before the wedding. They updated it that evening and not one guest turned up at the old address.',
    names: 'Arjun & Priya',
    event: 'Vivah',
    place: 'Jaipur',
    design: 'Mehendi & Haldi',
    demo: true,
  },
  {
    quote: 'My grandmother opened it on her own phone and scrolled all the way to the end. That has never happened with anything I have sent her.',
    names: 'Ryan & Grace',
    event: 'Holy Matrimony',
    place: 'Goa',
    design: 'Sage & Champagne',
    demo: true,
  },
  {
    quote: 'The replies simply arrived in my WhatsApp. I did not chase a single person, which is not how the rest of the wedding went.',
    names: 'Aryan & Simran',
    event: 'Engagement',
    place: 'Mumbai',
    design: 'Rose Gold Blush',
    demo: true,
  },
  {
    quote: 'It was ready the next morning. We had spent three weeks arguing about card stock before that.',
    names: 'Gurpreet & Harpreet',
    event: 'Anand Karaj',
    place: 'New Delhi',
    design: 'Cobalt & Gold',
    demo: true,
  },
  {
    quote: 'A year on, the link still works. We open it whenever we want to remember the countdown.',
    names: 'Anika & Rohan',
    event: 'Baby shower',
    place: 'Bengaluru',
    design: 'Cloud Nine',
    demo: true,
  },
];
