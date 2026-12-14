import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

// ponytail: only run auth session middleware on protected/auth routes — keeps /, /ads.txt, /blog/*, and legal pages crawler-clean
export const config = {
  matcher: [
    '/history/:path*',
    '/actions/:path*',
    '/decisions/:path*',
    '/meeting/:path*',
    '/new-meeting/:path*',
    '/login',
    '/auth/:path*',
    '/admin/:path*',
  ],
}
