// src/lib/supabase.ts
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

// Client-side Supabase client (for use in components)
export const createClient = () => createClientComponentClient()

// Environment variables validation
if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_URL')
}
if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_ANON_KEY')
}