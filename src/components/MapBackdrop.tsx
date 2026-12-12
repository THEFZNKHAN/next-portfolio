// Street map of New Delhi behind the hero, rendered with maptoposter from
// OpenStreetMap data (see README). Decorative only.
export function MapBackdrop() {
  return (
    <div aria-hidden="true" className="map pointer-events-none absolute -z-10 overflow-hidden">
      <div className="map-box">
        <picture className="settle block h-full w-full">
          <source media="(orientation: portrait)" type="image/avif" srcSet="/map/new-delhi-portrait.avif" />
          <source media="(orientation: portrait)" type="image/webp" srcSet="/map/new-delhi-portrait.webp" />
          <source type="image/avif" srcSet="/map/new-delhi.avif" />
          <img
            src="/map/new-delhi.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-60"
          />
        </picture>
      </div>
      <div className="map-vignette absolute inset-0" />
    </div>
  );
}
