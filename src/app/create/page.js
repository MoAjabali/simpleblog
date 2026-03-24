import BlogForm from "@components/BlogForm";
import { cookies } from "next/headers";

export default async function CreatePage() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth")?.value;
    return <BlogForm token={token} />;
}
