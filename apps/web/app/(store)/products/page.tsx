import { prisma } from '@/lib/db'
export default async function Catalog() {
  const products = await prisma.product.findMany({ where: { published: true }, take: 24, orderBy: { createdAt: 'desc' } })
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(p => (
        <a key={p.id} href={`/products/${p.slug}`} className="border p-3 rounded-lg">
          <div className="font-medium">{p.title}</div>
          <div className="text-sm text-gray-500">{(p.priceCents/100).toFixed(2)}</div>
        </a>
      ))}
    </div>
  )
}