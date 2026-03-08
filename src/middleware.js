import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function middleware(req){
  const cookieStore = await cookies();
  const token = cookieStore.get('auth');
  const userId = cookieStore.get('user_id');
  
  if(token){
    const res = await fetch(`http://localhost:80/api/me`, { 
      headers : {
        Authorization: `Bearer ${token.value}`,  
      }
    });
    const data = await res.json();
    if(!token || !data.data || data.data.id === userId)
      return NextResponse.redirect(new URL('/login', req.url))
  } else{
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return NextResponse.next()
}
export const config = {
  matcher: [ '/create', '/edit/:path*'] 
}