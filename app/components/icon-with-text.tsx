import { Icon, type IconName } from './icon'

export function IconWithText({
  icon,
  href,
  title,
  iconSize = 24,
  label,
}: {
  icon: IconName
  href: string
  title?: string
  iconSize?: number | string
  /** Accessible name when no visible title is shown. */
  label?: string
}) {
  return (
    <div className="flex flex-col items-center font-brand">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ?? title}
        className="inline-flex size-9 items-center justify-center rounded-full text-black/60 hover:bg-black/5"
      >
        <Icon name={icon} size={iconSize} />
      </a>
      {title !== undefined && <div className="mt-1">{title}</div>}
    </div>
  )
}
