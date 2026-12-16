import type { Service } from '~/content/schemas'
import { RichText } from './rich-text'

type Description = Service['descriptions'][number]

export function ServiceDescription({ name, subtitle, description, image }: Description) {
  return (
    <div className="-m-3 flex flex-wrap items-center">
      <div className="min-w-0 flex-1 basis-0 p-3 font-brand md:min-w-[50%]">
        <h3 className="mt-5 text-[17.6px] leading-normal">{name}</h3>
        {subtitle !== undefined && (
          <h5 className="mt-2 text-[13.28px] leading-normal">{subtitle}</h5>
        )}
        {description !== undefined && (
          <RichText
            as="p"
            html={description}
            className="mt-2 mb-4 text-justify text-[14.4px] leading-[1.5]"
          />
        )}
      </div>
      {image !== undefined && (
        <div className="w-full p-3 md:w-auto">
          <img
            src={image}
            alt=""
            width={150}
            height={150}
            loading="lazy"
            decoding="async"
            className="size-[150px] object-cover"
          />
        </div>
      )}
    </div>
  )
}
