'use client'
import { createClient } from "@/lib/supabase"
import { useState, useEffect } from "react"

export default function Home() {
  const [session, setSession] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })
  }, [])

  return (
    <main className="font-mono flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-to-br from-white via-gray-50 to-gray-100 text-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-black rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-black rotate-45"></div>
        <div className="absolute bottom-32 left-32 w-28 h-28 border border-black rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 border border-black rotate-12"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo with animation */}
        <div className="mb-6">
          <h1 className="text-6xl font-bold mb-2 tracking-tight bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent animate-pulse">
            ALO
          </h1>
          <div className="w-16 h-1 bg-black mx-auto rounded-full"></div>
        </div>
        
        {/* Enhanced description */}
        <div className="max-w-2xl mb-12">
          <p className="text-lg text-gray-600 mb-6">
            Track your active days, total prompts, and time spent across AI platforms.
          </p>
          <p className="text-lg font-semibold text-black border-l-4 border-black pl-4">
            AI usage = new resume.
          </p>
        </div>

        {/* CTA Button */}
        <div className="space-y-4">
          {session ? (
            <a
              href="/a/dashboard"
              className="inline-block px-8 py-4 border-2 border-black rounded-xl bg-black text-white hover:bg-white hover:text-black transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Go to Dashboard →
            </a>
          ) : (
            <a
              href="/auth/login"
              className="inline-block px-8 py-4 border-2 border-black rounded-xl bg-black text-white hover:bg-white hover:text-black transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              download extension →
            </a>
          )}
          <p className="text-sm text-gray-500">Free forever • No credit card required</p>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-black rounded-full animate-bounce"></div>
      <div className="absolute bottom-10 left-10 w-3 h-3 bg-gray-400 rounded-full animate-ping"></div>
    </main>
  );
}