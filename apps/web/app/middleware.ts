import { NextResponse, type NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const res = NextResponse.next()
  // Basic security headers
  res.headers.set('X-Frame-Options', 'SAMEORIGIN')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  // Age gate cookie check for storefront routes
  const url = new URL(req.url)
  if (url.pathname.startsWith('/products') || url.pathname.startsWith('/')) {
    const ok = req.cookies.get('age_verified')?.value === 'true'
    if (!ok && !url.pathname.startsWith('/age-gate'))
      return NextResponse.redirect(new URL('/age-gate', req.url))
  }
  return res
}

export const config = { matcher: ['/((?!api|_next|static|favicon.ico).*)'] }