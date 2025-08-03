import NextAuth from 'next-auth'
import GitHubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'

export default NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || 'github_placeholder',
      clientSecret: process.env.GITHUB_CLIENT_SECRET || 'github_secret_placeholder',
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'google_placeholder',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'google_secret_placeholder',
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-development',
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken
      return session
    },
  },
})
