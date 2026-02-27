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
        cookies().set("authToken", data.token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
        } )
        cookies().set("user", JSON.stringify(data.data.user), {
            httpOnly: false,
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
