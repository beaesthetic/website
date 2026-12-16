import DOMPurify from 'isomorphic-dompurify'
import { cn } from '~/lib/cn'

/** Sanitises an HTML string coming from Firestore. The only place that may render raw HTML. */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html)
}

export function RichText({
  html,
  as: Tag = 'div',
  className,
}: {
  html: string
  as?: 'div' | 'p' | 'span'
  className?: string
}) {
  // Sanitised above; this is the single place allowed to render raw HTML.
  return <Tag className={cn(className)} dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
}
