/** Rounded photo banner with the page title, shared by the service and promo pages. */
export function PageBanner({ image, title }: { image: string; title: string }) {
  return (
    <div className="page-container pt-6 sm:pt-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] bg-sand sm:aspect-[16/6] sm:rounded-[36px]">
        <img
          src={image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          data-mask
          className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <h1 className="font-display text-4xl leading-[1.05] font-light tracking-[-.01em] text-white sm:text-6xl">
            {title}
          </h1>
        </div>
      </div>
    </div>
  )
}
