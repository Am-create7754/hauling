import { asset } from '../../lib/asset'

/**
 * Responsive local image. `src` is the base path without extension, e.g. /images/fleet-tandem.
 * Each base has a 1600px (`.webp`) and 800px (`-sm.webp`) rendition.
 */
export default function Picture({ src: path, alt, sizes = '100vw', className = '', priority = false, ...rest }) {
  const src = asset(path)
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-sm.webp 800w, ${src}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
