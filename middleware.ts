import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/auth'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  
  // Check if the path starts with our secret admin route
  if (pathname.startsWith('/XTpSdz9-CQcg-Sristy/dashboard')) {
    const token = request.cookies.get('auth-token')
    
    if (!token) {
      return NextResponse.redirect(new URL('/XTpSdz9-CQcg-Sristy', request.url))
    }
    
    const session = await verifyToken(token.value)
    
    if (!session) {
      return NextResponse.redirect(new URL('/XTpSdz9-CQcg-Sristy', request.url))
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: '/XTpSdz9-CQcg-Sristy/dashboard/:path*'
}