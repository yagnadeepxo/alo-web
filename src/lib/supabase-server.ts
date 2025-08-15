// src/lib/supabase-server.ts
import { createServerComponentClient, createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

// Server component client
export const createServerClient = () => createServerComponentClient({ cookies })

// Route handler client  
export const createRouteClient = () => createRouteHandlerClient({ cookies })