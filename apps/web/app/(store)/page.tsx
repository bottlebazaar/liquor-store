import Link from 'next/link'
export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Discover your next favorite bottle</h1>
      <p>Shop curated tequilas, bourbons, whiskeys, vodkas, and seasonal drops.</p>
      <Link className="underline" href="/products">Browse products →</Link>
    </div>
  )
}