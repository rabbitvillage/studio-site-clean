// The link or adjacent brand name provides the accessible name.
export function BrandMark({ className = "" }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true">
    {/* The generated raster identity is shared by the site and browser icons. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/brand/rabbit-mark.png" width={256} height={256} alt="" decoding="async" />
  </span>;
}
