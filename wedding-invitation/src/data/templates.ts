// A design belongs in `templates` only once public/templates/<slug>.html is a
// working demo, because its card links straight there. Anything still being
// drawn goes in `upcoming` instead, which renders as an inert card — no link,
// so nobody taps through to a page that isn't built yet.
//
// The card image for each entry is shot from the demo itself:
//   public/assets/cards/<slug>.webp      786 × 1704
//   public/assets/cards/<slug>-sm.webp   393 × 852
// Re-shoot both whenever a design changes (README → "Card images").

export type Occasion = 'wedding' | 'ceremony' | 'before' | 'festive' | 'world' | 'family' | 'company';

/* The studio leads with Indian celebrations. Occasions marked `more` — birthdays,
   company events and the designs from other traditions — stay in the
   collection, but sit behind a "More" button on the home page and the
   collection page rather than in the first view. */
export const occasions: { id: Occasion; label: string; more?: boolean }[] = [
  { id: 'wedding', label: 'Weddings' },
  { id: 'ceremony', label: 'Mehendi, Haldi & Sangeet' },
  { id: 'before', label: 'Engagement' },
  { id: 'festive', label: 'Home, baby & festivals' },
  { id: 'world', label: 'Around the world', more: true },
  { id: 'family', label: 'Birthdays and family', more: true },
  { id: 'company', label: 'Company events', more: true },
];

const moreIds = new Set(occasions.filter((o) => o.more).map((o) => o.id));

export interface Template {
  slug: string;
  title: string;
  /** What it is for, in a few words — shown under the title. */
  label: string;
  occasion: Occasion;
  /** One sentence on the idea of the design. */
  blurb: string;
  /** The design's own ground colour: painted behind the card while it loads. */
  ground: string;
}

export const templates: Template[] = [
  { slug: 'muslim_nikah', title: 'Storybook Nikah', label: 'Muslim wedding', occasion: 'wedding', ground: '#EFE9D8',
    blurb: 'An illustrated walk through a garden toward the Nikah, the bride’s veil unfolding into the invitation.' },
  { slug: 'hindu_vivah', title: 'Storybook Vivah', label: 'Hindu wedding', occasion: 'wedding', ground: '#F6E7CB',
    blurb: 'A marigold garden that opens onto the mandap, painted scene by scene as you scroll.' },
  { slug: 'christian_matrimony', title: 'Storybook Matrimony', label: 'Christian wedding', occasion: 'wedding', ground: '#E9E6DA',
    blurb: 'A hillside chapel and a flowered cross, the veil drawing you on toward the vows.' },
  { slug: 'sikh_anand_karaj', title: 'Phulkari at Dawn', label: 'Sikh Anand Karaj', occasion: 'wedding', ground: '#12224A',
    blurb: 'Dawn over the sarovar, bordered in phulkari embroidery, with the four laavan walked one by one.' },
  { slug: 'kerala_kasavu', title: 'Kasavu', label: 'Kerala wedding', occasion: 'wedding', ground: '#FBF6EA',
    blurb: 'Handloom white with a woven gold border. You light the brass lamp and the invitation unrolls.' },
  { slug: 'tamil_kalyanam', title: 'Kolam Kalyanam', label: 'Tamil wedding', occasion: 'wedding', ground: '#7A1F2B',
    blurb: 'At a temple doorway hung with mango leaves, a kolam is drawn dot by dot and joined by one looping line, in Kanjivaram colours.' },
  { slug: 'bengali_biye', title: 'Alpona', label: 'Bengali wedding', occasion: 'wedding', ground: '#B3141F',
    blurb: 'Touch the shankha-pola and a white alpona paints itself onto the red, ring by ring. Shubho Bibaho.' },
  { slug: 'royal_rajputana', title: 'Jharokha', label: 'Royal Rajasthani wedding', occasion: 'wedding', ground: '#C2185B',
    blurb: 'Carved jharokha shutters swing open onto a lake palace at dusk, and the wedding week is set out as a royal itinerary.' },
  { slug: 'mehendi_raat', title: 'Mehendi Raat', label: 'Mehendi night', occasion: 'ceremony', ground: '#1E3B26',
    blurb: 'Tap to apply the mehendi: a henna mandala draws itself until the couple’s names develop in the stain.' },
  { slug: 'haldi_morning', title: 'Haldi Morning', label: 'Haldi ceremony', occasion: 'ceremony', ground: '#FFCB2E',
    blurb: 'Marigold garlands over a brass urli. One tap splashes haldi across the screen and reveals the couple.' },
  { slug: 'sangeet_night', title: 'Sangeet Night', label: 'Sangeet', occasion: 'ceremony', ground: '#2A0A33',
    blurb: 'Strike the dhol to light a theatre marquee, then scroll the family’s performances like a playlist.' },
  { slug: 'chuppah', title: 'Under the Chuppah', label: 'Jewish wedding', occasion: 'world', ground: '#FAF6EE',
    blurb: 'A canopy in the breeze, a papercut border, and a glass you break yourself. Mazel tov.' },
  { slug: 'double_happiness', title: 'Double Happiness', label: 'Chinese wedding', occasion: 'world', ground: '#C8102E',
    blurb: 'A red envelope that opens onto paper-cut peonies, the tea ceremony and the banquet.' },
  { slug: 'pressed_garden', title: 'The Pressed Garden', label: 'Garden wedding', occasion: 'world', ground: '#F4F1E8',
    blurb: 'A botanist’s herbarium. Every part of the day is a pressed flower with a handwritten label.' },
  { slug: 'constellation', title: 'Written in the Stars', label: 'Celestial wedding', occasion: 'world', ground: '#0B1026',
    blurb: 'Your initials as two constellations that join, under the real moon of your wedding night.' },
  { slug: 'boarding_pass', title: 'Boarding Pass', label: 'Destination wedding', occasion: 'world', ground: '#DCEBF5',
    blurb: 'A ticket you tear to check in, a split-flap countdown and the weekend as a flight plan.' },
  { slug: 'wedding_times', title: 'The Wedding Times', label: 'Newspaper invitation', occasion: 'world', ground: '#F1EDE2',
    blurb: 'The front page of a broadsheet. Your wedding is the headline and the classifieds take the RSVP.' },
  { slug: 'midnight_deco', title: 'Midnight Deco', label: 'Black-tie reception', occasion: 'world', ground: '#07130F',
    blurb: 'Brass gates part on a 1920s ballroom. The evening is set out like a theatre bill.' },
  { slug: 'engagement', title: 'The Ring', label: 'Engagement', occasion: 'before', ground: '#2A0E1E',
    blurb: 'Two gold bands drift together as you scroll and lock as your names appear.' },
  { slug: 'save_the_date', title: 'The Calendar Page', label: 'Save the date', occasion: 'before', ground: '#FAFAF7',
    blurb: 'One calendar page, one red pen circling the day, and a button that adds it to their diary.' },
  { slug: 'griha_pravesh', title: 'Griha Pravesh', label: 'Housewarming puja', occasion: 'festive', ground: '#A9452A',
    blurb: 'Tap the carved front door under its toran and it swings open on the family and the new address, as a rangoli blooms at the threshold.' },
  { slug: 'naamkaran', title: 'Naamkaran', label: 'Naming ceremony', occasion: 'festive', ground: '#FCEBDD',
    blurb: 'A garlanded wooden palna rocks gently. Tap it and the baby’s name is revealed letter by letter, as if whispered.' },
  { slug: 'diwali_milan', title: 'Diwali Milan', label: 'Diwali party', occasion: 'festive', ground: '#12164A',
    blurb: 'Light seven clay diyas one by one and the night warms as a rangoli blooms, ring by ring. No fireworks needed.' },
  { slug: 'first_birthday', title: 'Up, Up and One', label: 'First birthday', occasion: 'family', ground: '#FFFBF2',
    blurb: 'Cut-paper balloons hold up a giant one. Pop them and the party details drop out.' },
  { slug: 'side_a_birthday', title: 'Side A', label: 'Milestone birthday', occasion: 'family', ground: '#F3EBDD',
    blurb: 'The party as a record release. Drop the needle and the track list is the running order.' },
  { slug: 'little_mobile', title: 'The Little Mobile', label: 'Baby shower', occasion: 'family', ground: '#F6F0E6',
    blurb: 'A felt nursery mobile that really swings. Guests hang a wish for the baby on it.' },
  { slug: 'tree_rings', title: 'Twenty-Five Rings', label: 'Anniversary', occasion: 'family', ground: '#F2EBDD',
    blurb: 'A marriage as the rings of a tree, one for each year. Scrub through them to the party.' },
  { slug: 'open_house', title: 'Open House', label: 'Housewarming', occasion: 'family', ground: '#123A7A',
    blurb: 'A blueprint of the new home that draws itself. Open the door and the windows light up.' },
  { slug: 'summit', title: 'Summit', label: 'Conference and offsite', occasion: 'company', ground: '#F7F7F5',
    blurb: 'Swiss-grid type and one field of blue dots that regroups into the agenda, the clock and the map.' },
  { slug: 'launch_night', title: 'Launch Night', label: 'Product launch and gala', occasion: 'company', ground: '#0A0A0C',
    blurb: 'A dark stage and one spotlight. Sweep it to find the title, then the house lights come up.' },
];

export interface Upcoming {
  title: string;
  label: string;
}

export const upcoming: Upcoming[] = [];

/** Indian celebrations: what the home page leads with. */
export const featured = templates.filter((t) => !moreIds.has(t.occasion));
/** Birthdays, company events and other traditions: behind "More". */
export const more = templates.filter((t) => moreIds.has(t.occasion));

export const bySlug = (slug: string) => templates.find((t) => t.slug === slug)!;
