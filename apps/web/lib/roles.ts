// apps/web/lib/roles.ts
import { getServerSession } from 'next-auth'
import { authConfig } from './auth'
export async function requireRole(roles: ('ADMIN'|'STAFF')[]) {
  const session = await getServerSession(authConfig)
  if (!session || !roles.includes((session as any).role)) {
    throw new Response('Unauthorized', { status: 401 })
  }
}