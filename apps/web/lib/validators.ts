import { z } from 'zod'
export const createProductSchema = z.object({
  title: z.string().min(2), slug: z.string().min(2), brandId: z.string(), categoryId: z.string(),
  descriptionMd: z.string(), abv: z.number().min(0), volumeMl: z.number().int().min(50),
  priceCents: z.number().int().min(0), compareAtCents: z.number().int().optional(),
  sku: z.string().min(3), upc: z.string().optional(), tags: z.array(z.string()).default([]),
  images: z.array(z.string()).default([]), published: z.boolean().default(true)
})