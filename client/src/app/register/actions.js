"use server";

import { redirect } from "next/navigation";
import { API_ENDPOINTS } from "@config/api";

export async function register(state, formData) {
    const username = formData.get("username");
    const full_name = formData.get("full_name");
    const email = formData.get("email");
    const password = formData.get("password");

    const res = await fetch(API_ENDPOINTS.REGISTER, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username,
            full_name,
            email,
            password,
        }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
        redirect("/login");
    } else {
        return {
            error: data.message ? data.message : "فشل إنشاء الحساب",
        };
    }
}
