// The sample reels on /videos/. Each is a real MP4 cut from one of our own
// designs with placeholder names — never a client's film unless they said yes.
//
// Files live in public/assets/videos/: <slug>.mp4 (540 × 960, H.264, no audio
// track) and <slug>.webp (its poster). Keep each film under about 1.5 MB; the
// page only fetches one when it is tapped. See README → "Videos".
import { bySlug } from './templates';

export interface Reel {
  slug: string;
  title: string;
  /** What kind of event it is cut for. */
  style: string;
  seconds: number;
  src: string;
  poster: string;
}

const make = (slug: string, seconds: number): Reel => {
  const t = bySlug(slug);
  return { slug, title: t.title, style: t.label, seconds, src: `/assets/videos/${slug}.mp4`, poster: `/assets/videos/${slug}.webp` };
};

export const reels: Reel[] = [
  make('kerala_kasavu', 16),
  make('double_happiness', 16),
  make('constellation', 16),
  make('midnight_deco', 16),
  make('first_birthday', 16),
  make('launch_night', 16),
];
