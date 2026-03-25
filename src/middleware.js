import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "./config/api";

export async function middleware(req) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth')?.value;
  const { pathname } = req.nextUrl;
  const isAuthPage = pathname === '/login' || pathname === '/register';

  if (!token) {
    if (isAuthPage) return NextResponse.next();
    return NextResponse.redirect(new URL('/login', req.url));
  }

  try {
    const res = await fetch(API_ENDPOINTS.ME, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      if (isAuthPage) {
        return NextResponse.redirect(new URL('/', req.url));
      }
      return NextResponse.next();
    } else {
      if (isAuthPage) return NextResponse.next();
      const response = NextResponse.redirect(new URL('/login', req.url));
      response.cookies.delete('auth');
      return response;
    }
  } catch (error) {
    if (isAuthPage) return NextResponse.next();
    return NextResponse.redirect(new URL('/login', req.url));
  }
}

export const config = {
  matcher: ['/create', '/edit/:path*', '/login', '/register']
}