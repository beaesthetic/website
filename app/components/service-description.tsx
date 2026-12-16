import type { Service } from '~/content/schemas'
import { RichText } from './rich-text'

type Description = Service['descriptions'][number]

export function ServiceDescription({ name, subtitle, description, image }: Description) {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-5 border-b border-line py-8 first:pt-0 last:border-b-0">
      <div className="min-w-0 flex-[1_1_320px]">
        <h3 className="font-display text-[28px] leading-tight font-normal">{name}</h3>
        {subtitle !== undefined && (
          <p className="mt-1 text-sm font-semibold tracking-[.08em] text-clay uppercase">
            {subtitle}
          </p>
        )}
        {description !== undefined && (
          <RichText as="p" html={description} className="mt-3 leading-[1.65] text-body" />
        )}
      </div>
      {image !== undefined && (
        <img
          src={image}
          alt=""
          width={200}
          height={200}
          loading="lazy"
          decoding="async"
          className="size-[200px] rounded-3xl bg-sand object-cover max-sm:w-full"
        />
      )}
    </div>
  )
}
