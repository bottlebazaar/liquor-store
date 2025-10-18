import { cookies } from 'next/headers'
import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

function getSessionId() {
  const jar = cookies()
  let id = jar.get('cart_id')?.value
  if (!id) { id = crypto.randomUUID(); jar.set('cart_id', id) }
  return id
}

export async function POST(req: Request) {
  const form = await req.formData()
  const productId = String(form.get('productId'))
  const p = await prisma.product.findUnique({ where: { id: productId } })
  if (!p) return NextResponse.json({ error: 'Invalid product' }, { status: 400 })
  const sessionId = getSessionId()
  const cart = await prisma.cart.upsert({
    where: { sessionId },
    create: { sessionId },
    update: {}
  })
  await prisma.cartItem.create({ data: { cartId: cart.id, productId: p.id, priceCents: p.priceCents, qty: 1 } })
  return NextResponse.redirect('/cart')
}