/**
 * Cloudinary URL optimizer — serves WebP/AVIF via f_auto and compresses via q_auto.
 * Safe to call on already-optimized or non-Cloudinary URLs.
 */

export type ImageSizePreset = 'hero' | 'card' | 'thumbnail' | 'logo' | 'background';

export const IMAGE_SIZE_PRESETS: Record<
  ImageSizePreset,
  { widths: number[]; sizes: string; defaultWidth: number }
> = {
  hero: {
    widths: [640, 960, 1280, 1920],
    sizes: '100vw',
    defaultWidth: 1920,
  },
  card: {
    widths: [300, 450, 600, 800],
    sizes: '(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw',
    defaultWidth: 600,
  },
  thumbnail: {
    widths: [120, 200, 300],
    sizes: '200px',
    defaultWidth: 300,
  },
  logo: {
    widths: [64, 96, 128],
    sizes: '72px',
    defaultWidth: 128,
  },
  background: {
    widths: [768, 1280, 1920],
    sizes: '100vw',
    defaultWidth: 1920,
  },
};

export function optimizeImageUrl(
  url: string,
  options?: { width?: number; quality?: 'auto' | 'auto:good' | 'auto:best' }
): string {
  if (!url) return url;

  if (url.includes('res.cloudinary.com')) {
    const quality = options?.quality ?? 'auto';
    const transforms: string[] = [`f_auto`, `q_${quality}`];
    if (options?.width) transforms.push(`w_${options.width}`);

    const transformStr = transforms.join(',');

    if (url.includes('/upload/')) {
      const uploadIdx = url.indexOf('/upload/') + '/upload/'.length;
      const afterUpload = url.slice(uploadIdx);

      if (/^(f_|w_|c_|q_|g_|e_)/.test(afterUpload)) {
        if (!afterUpload.startsWith('f_auto')) {
          return url.replace('/upload/', `/upload/${transformStr}/`);
        }
        if (options?.width && !afterUpload.includes(`w_${options.width}`)) {
          return url.replace('/upload/', `/upload/${transformStr}/`);
        }
        return url;
      }

      return url.replace('/upload/', `/upload/${transformStr}/`);
    }
  }

  return url;
}

export function buildResponsiveSrcSet(url: string, widths: number[]): string | undefined {
  if (!url.includes('res.cloudinary.com')) return undefined;
  return widths
    .map((w) => `${optimizeImageUrl(url, { width: w })} ${w}w`)
    .join(', ');
}

export function getImagePreset(size: ImageSizePreset) {
  return IMAGE_SIZE_PRESETS[size];
}

/** Wrap a URL for use in CSS background-image values. */
export function optimizeBackgroundUrl(url: string, width = 1920): string {
  return optimizeImageUrl(url, { width });
}
