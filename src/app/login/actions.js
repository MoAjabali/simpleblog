"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(state, formData) {
    const email = formData.get("email");
    const password = formData.get("password")

    const res = await fetch("http://localhost:80/api/login",{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    })
    
    const data = await res.json();
    if(res.ok && data.success){    
        const cookieStore = await cookies();
        cookieStore.set("auth", data.data.token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
        } )
        cookieStore.set("user_id", JSON.stringify(data.data.user.id), {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
        })
        
        redirect("/")
    }else{
        return {
            error: data.message ? data.message :"فشل في تسجيل الدخول",
        }
    }
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("auth");
    cookieStore.delete("user_id");
}
