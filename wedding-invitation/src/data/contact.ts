// Every call to action on this site opens a WhatsApp thread, so the opening
// message is part of the link rather than something the couple has to type.
export const WA = 'https://wa.me/919645896622';

export const wa = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;
