"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import type { User } from "@supabase/auth-helpers-nextjs"

export default function CreateUsernamePage() {
  const [user, setUser] = useState<User | null>(null)
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [checkingAvailability, setCheckingAvailability] = useState(false)
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      
      if (!user) {
        router.push("/auth/login")
        return
      }
      
      setUser(user)
      
      // Check if user already has a username
      const { data: profile } = await supabase
        .from("users")
        .select("username")
        .eq("id", user.id)
        .single()
      
      if (profile?.username) {
        // User already has username, redirect to their profile
        router.push(`/${profile.username}`)
        return
      }
      
      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  const checkUsernameAvailability = async (usernameToCheck: string) => {
    if (!usernameToCheck || usernameToCheck.length < 3) {
      setIsAvailable(null)
      return
    }

    setCheckingAvailability(true)
    
    try {
      const { data, error } = await supabase
        .from("users")
        .select("username")
        .eq("username", usernameToCheck.toLowerCase())
        .single()

      if (error && error.code === "PGRST116") {
        // No rows found, username is available
        setIsAvailable(true)
      } else if (data) {
        // Username exists
        setIsAvailable(false)
      }
    } catch (error) {
      console.error("Error checking username:", error)
      setIsAvailable(null)
    } finally {
      setCheckingAvailability(false)
    }
  }

  const handleUsernameChange = (value: string) => {
    // Only allow alphanumeric and underscore, lowercase
    const cleanedValue = value.toLowerCase().replace(/[^a-z0-9_]/g, "")
    setUsername(cleanedValue)
    setError("")
    
    // Debounced availability check
    if (cleanedValue.length >= 3) {
      const timeoutId = setTimeout(() => {
        checkUsernameAvailability(cleanedValue)
      }, 500)
      
      return () => clearTimeout(timeoutId)
    } else {
      setIsAvailable(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user || !username) return
    
    if (username.length < 3) {
      setError("Username must be at least 3 characters long")
      return
    }
    
    if (username.length > 20) {
      setError("Username must be less than 20 characters")
      return
    }
    
    if (isAvailable === false) {
      setError("Username is not available")
      return
    }

    setSubmitting(true)
    setError("")

    try {
      const { error } = await supabase
        .from("users")
        .update({ username: username.toLowerCase() })
        .eq("id", user.id)

      if (error) {
        if (error.code === "23505") {
          setError("Username is already taken")
        } else {
          setError("Failed to create username. Please try again.")
        }
        return
      }

      // Success! Redirect to their new profile
      router.push(`/${username.toLowerCase()}`)
    } catch (error) {
      console.error("Error creating username:", error)
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white" style={{ fontFamily: "monospace" }}>
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-black"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center" style={{ fontFamily: "monospace" }}>
      <div className="max-w-md w-full space-y-8 px-4">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-black">
            Create Your Username
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Choose a unique username for your public profile
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <div className="relative">
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-black focus:border-black focus:z-10 sm:text-sm"
                placeholder="Enter your username"
                minLength={3}
                maxLength={20}
                pattern="[a-z0-9_]+"
              />
              
              {checkingAvailability && (
                <div className="absolute right-3 top-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-400"></div>
                </div>
              )}
              
              {!checkingAvailability && isAvailable === true && (
                <div className="absolute right-3 top-2 text-green-500">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
              
              {!checkingAvailability && isAvailable === false && (
                <div className="absolute right-3 top-2 text-red-500">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            
            <div className="mt-2 text-xs text-gray-500">
              Only lowercase letters, numbers, and underscores. 3-20 characters.
            </div>
            
            {isAvailable === true && (
              <div className="mt-2 text-xs text-green-600">
                Username is available!
              </div>
            )}
            
            {isAvailable === false && (
              <div className="mt-2 text-xs text-red-600">
                Username is already taken
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={submitting || !username || username.length < 3 || isAvailable === false}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {submitting ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </div>
              ) : (
                "Create Username"
              )}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => router.push("/a/dashboard")}
              className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
            >
              Skip for now
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}