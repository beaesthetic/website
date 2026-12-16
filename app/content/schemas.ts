import { Timestamp } from 'firebase/firestore'
import { z } from 'zod'

/** One block on a service detail page. */
const serviceDescription = z.object({
  name: z.string(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
})

/** A `website-services` document. `name` is the URL slug; image paths point into `public/img/`. */
export const serviceSchema = z.object({
  name: z.string().min(1),
  title: z.string(),
  thumbnail: z.string(),
  description: z.string().optional(),
  descriptions: z.array(serviceDescription).default([]),
})
export type Service = z.infer<typeof serviceSchema>

/** A `website-promo` document. Timestamps become `Date`s here, once, at the boundary. */
export const promoSchema = z.object({
  name: z.string().min(1),
  description: z.string().default(''),
  image: z.string(),
  insertDate: z.instanceof(Timestamp).transform((t) => t.toDate()),
  expiryDate: z
    .instanceof(Timestamp)
    .transform((t) => t.toDate())
    .optional(),
})
export type Promo = z.infer<typeof promoSchema>

/** Parses Firestore documents, skipping (and logging) malformed ones instead of breaking the page. */
export function parseDocuments<T>(
  schema: z.ZodType<T>,
  docs: readonly { id: string; data: unknown }[],
  collection: string,
): T[] {
  const parsed: T[] = []
  for (const doc of docs) {
    const result = schema.safeParse(doc.data)
    if (result.success) parsed.push(result.data)
    else console.warn(`[content] skipping malformed ${collection}/${doc.id}:`, result.error.message)
  }
  return parsed
}
