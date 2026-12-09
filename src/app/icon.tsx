import { monogram } from '@/lib/monogram';

// The site's only favicon source (replaces favicon.ico).
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return monogram(size.width, { rounded: true });
}
