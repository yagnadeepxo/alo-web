// src/middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // If user is not signed in and trying to access protected routes
  if (!session && req.nextUrl.pathname.startsWith('/a/dashboard')) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  // If user is signed in and trying to access login page
  if (session && req.nextUrl.pathname === '/auth/login') {
    return NextResponse.redirect(new URL('/a/dashboard', req.url))
  }


  // Redirect root to dashboard if authenticated
  if (session && req.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/a/dashboard', req.url))
  }

  if (!session && req.nextUrl.pathname === '/a/create-username') {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}