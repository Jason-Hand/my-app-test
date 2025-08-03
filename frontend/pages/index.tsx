import { useSession, signIn, signOut } from 'next-auth/react'
import { useState, useEffect } from 'react'
import Head from 'next/head'

interface ApiStatus {
  status: string;
  message: string;
  database?: {
    status: string;
  };
}

export default function Home() {
  const { data: session, status } = useSession()
  const [apiStatus, setApiStatus] = useState<ApiStatus | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const response = await fetch('http://localhost:8000/health')
        const data = await response.json()
        setApiStatus(data)
      } catch (error) {
        console.error('API health check failed:', error)
        setApiStatus({
          status: 'error',
          message: 'API connection failed'
        })
      } finally {
        setLoading(false)
      }
    }

    checkApiStatus()
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Startup Stack - NextJS + FastAPI + PostgreSQL</title>
        <meta name="description" content="Modern startup stack with NextAuth authentication" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              🚀 Startup Stack
            </h1>
            <p className="text-xl text-gray-600">
              NextJS 14 + FastAPI + PostgreSQL + NextAuth
            </p>
          </header>

          {/* Authentication Section */}
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6 mb-8">
            {session ? (
              <div className="text-center">
                <div className="mb-4">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="w-16 h-16 rounded-full mx-auto mb-3"
                    />
                  )}
                  <h3 className="text-lg font-semibold">Welcome back!</h3>
                  <p className="text-gray-600">{session.user?.email}</p>
                </div>
                <button
                  onClick={() => signOut()}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4">Get Started</h3>
                <p className="text-gray-600 mb-6">
                  Sign in to access your startup dashboard
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => signIn('github')}
                    className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded transition duration-200 flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                    </svg>
                    Continue with GitHub
                  </button>
                  <button
                    onClick={() => signIn('google')}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 font-bold py-2 px-4 rounded border border-gray-300 transition duration-200 flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* API Status Section */}
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">🔧 System Status</h2>
            {loading ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Checking system status...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">Frontend (NextJS)</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    ✅ Running
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">Backend (FastAPI)</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    apiStatus?.status === 'healthy' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {apiStatus?.status === 'healthy' ? '✅ Healthy' : '❌ Error'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">Database (PostgreSQL)</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    apiStatus?.database?.status === 'connected' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {apiStatus?.database?.status === 'connected' ? '✅ Connected' : '❌ Disconnected'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Features Section */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">🚀 Startup Stack Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-3">⚡ NextJS 14</h3>
                <p className="text-gray-600">
                  Modern React framework with App Router, SSR, and TypeScript support for blazing-fast development.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-3">🔒 NextAuth</h3>
                <p className="text-gray-600">
                  Complete authentication solution with GitHub, Google, and custom credential providers.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-3">⚡ FastAPI</h3>
                <p className="text-gray-600">
                  High-performance async Python API with automatic documentation and type validation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
} 