import { useId } from 'react';

/**
 * NS SiteCraft Solutions mark: three rounded diagonal bars, green to blue.
 * Vector redraw of the owner's logo (source PNGs in assets/brand/source).
 * Width follows height through the viewBox, so the mark never stretches.
 */
export default function BrandMark({ className, size = 32, title }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={className}
      viewBox="20 22 333 274"
      height={size}
      width={(size * 333) / 274}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fd1a1" />
          <stop offset="1" stopColor="#2fae8a" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6ee7c8" />
          <stop offset=".55" stopColor="#4fb3d9" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4cc3f0" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect x="41" y="63" width="52" height="150" rx="26" transform="rotate(20 67 138)" fill={`url(#${id}a)`} />
      <rect x="123" y="22" width="112" height="256" rx="56" transform="rotate(20 179 150)" fill={`url(#${id}b)`} />
      <rect x="238" y="110" width="96" height="184" rx="48" transform="rotate(20 286 202)" fill={`url(#${id}c)`} />
    </svg>
  );
}
