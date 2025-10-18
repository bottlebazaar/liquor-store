import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q') || ''
  const products = await prisma.product.findMany({ where: { title: { contains: q, mode: 'insensitive' }, published: true }, take: 20 })
  return NextResponse.json(products)
}