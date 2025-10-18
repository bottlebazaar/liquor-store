import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
export default async function ProductPage({ params }: { params: { slug: string } }) {
  const p = await prisma.product.findUnique({ where: { slug: params.slug } })
  if (!p || !p.published) return notFound()
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{p.title}</h1>
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.descriptionMd }} />
      <form action="/api/cart" method="post" className="space-x-2">
        <input type="hidden" name="productId" value={p.id} />
        <button className="border px-4 py-2 rounded">Add to Cart</button>
      </form>
    </div>
  )
}