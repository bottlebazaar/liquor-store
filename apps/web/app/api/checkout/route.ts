import Stripe from 'stripe'
import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST() {
  // Minimal example: create a PaymentIntent for the active cart
  const items = await prisma.cartItem.findMany({ take: 50 })
  const amount = items.reduce((s, i) => s + i.priceCents * i.qty, 0)
  const pi = await stripe.paymentIntents.create({ amount, currency: 'usd' })
  return NextResponse.json({ clientSecret: pi.client_secret })
}