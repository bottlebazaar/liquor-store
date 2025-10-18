import { prisma } from '@/lib/db'
import { createProductSchema } from '@/lib/validators'
import { NextResponse } from 'next/server'

export async function GET() {
  const products = await prisma.product.findMany({ take: 100, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const data = await req.json()
  const parsed = createProductSchema.safeParse(data)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  const created = await prisma.product.create({ data: parsed.data })
  return NextResponse.json(created, { status: 201 })
}