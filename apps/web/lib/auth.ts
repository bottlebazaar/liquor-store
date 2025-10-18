import NextAuth, { type NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prisma } from './db'
import bcrypt from 'bcryptjs'

export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: { email: {}, password: {} },
      async authorize(c) {
        if (!c?.email || !c?.password) return null
        const user = await prisma.user.findUnique({ where: { email: c.email } })
        if (!user) return null
        const ok = await bcrypt.compare(c.password, user.password)
        return ok ? { id: user.id, name: user.name ?? '', email: user.email, role: user.role } as any : null
      }
    })
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as any).role
      return token
    },
    async session({ session, token }) {
      (session as any).role = token.role
      return session
    }
  }
}