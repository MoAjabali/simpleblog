import { cookies } from "next/headers";
import { cache } from "react";
import { API_ENDPOINTS } from "@config/api";

export const getUser = cache(async () => {
  const cookieStore = await cookies();
  const token = (await cookieStore).get("auth")?.value;

  if (!token) return null;

  try {
    const res = await fetch(API_ENDPOINTS.ME, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 0 }, 
    });

    if (!res.ok) return null;
    
    const data = await res.json();
    return {
      user: data.data || null,
      token: token
    };
  } catch (error) {
    console.error("Auth Service Error:", error);
    return null;
  }
});
