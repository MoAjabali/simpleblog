import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "./config/api";

export async function middleware(req) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth')?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  try {
    const res = await fetch(API_ENDPOINTS.ME, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  } catch (error) {
    console.error("Middleware Error:", error);
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}
export const config = {
  matcher: [ '/create', '/edit/:path*'] 
}