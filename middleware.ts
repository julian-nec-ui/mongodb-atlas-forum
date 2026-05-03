import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function runs for every request by default
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/api/auth/get-session') {
  // Do not redirect to /api/auth/get-session/ or vice-versa here
  return NextResponse.next();
}
  // Example: Redirect unauthorized users
  const token = request.cookies.get('session')
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  return NextResponse.next()
}

// Limit middleware to specific paths
export const config = {
  matcher: '/dashboard/:path*',
}
