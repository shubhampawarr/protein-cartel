import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute =
    pathname.startsWith('/admin') &&
    pathname !== '/admin/login';

  if (!isAdminRoute) {
    return NextResponse.next();
  }

  const isLoggedIn = request.cookies.get('admin-auth')?.value === 'true';

  if (!isLoggedIn) {
    const loginUrl = new URL('/admin/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};