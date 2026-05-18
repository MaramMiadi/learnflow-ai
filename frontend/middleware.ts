import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;

  // Define protected and auth routes
  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isInstructorRoute = pathname.startsWith('/instructor');
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');

  // If trying to access dashboard/instructor without token, redirect to login
  if ((isDashboardRoute || isInstructorRoute) && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If trying to access login/register with token, redirect to dashboard
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/instructor/:path*', '/login', '/register'],
};
