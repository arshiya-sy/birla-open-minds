import React from 'react';
import {
  optimizeImageUrl,
  buildResponsiveSrcSet,
  getImagePreset,
  type ImageSizePreset,
} from '../utils/imageOptimization';

interface LazyImageProps extends Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'loading' | 'decoding' | 'fetchPriority'
> {
  /** Above-the-fold / LCP images — eager load with high fetch priority. */
  priority?: boolean;
  /** Optional max width passed to Cloudinary for responsive delivery. */
  deliveryWidth?: number;
  /** Preset responsive widths + sizes for Cloudinary srcset generation. */
  imageSize?: ImageSizePreset;
}

export default function LazyImage({
  src,
  priority = false,
  deliveryWidth,
  imageSize,
  loading,
  decoding,
  fetchPriority,
  sizes,
  srcSet,
  ...props
}: LazyImageProps) {
  const preset = imageSize ? getImagePreset(imageSize) : undefined;
  const resolvedWidth = deliveryWidth ?? preset?.defaultWidth;

  const optimizedSrc =
    typeof src === 'string'
      ? optimizeImageUrl(src, resolvedWidth ? { width: resolvedWidth } : undefined)
      : src;

  const responsiveSrcSet =
    srcSet ??
    (typeof src === 'string' && preset ? buildResponsiveSrcSet(src, preset.widths) : undefined);

  const responsiveSizes = sizes ?? preset?.sizes;

  return (
    <img
      {...props}
      src={optimizedSrc}
      srcSet={responsiveSrcSet}
      sizes={responsiveSrcSet ? responsiveSizes : sizes}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={decoding ?? 'async'}
      fetchPriority={fetchPriority ?? (priority ? 'high' : 'auto')}
    />
  );
}
