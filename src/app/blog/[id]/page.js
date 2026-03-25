import BlogDetail from "@components/BlogDetail";
import { getUser } from "@services/auth";
import { notFound } from "next/navigation";

async function getBlog(id) {
    const res = await fetch(`http://localhost:80/api/blogs/${id}`, {
        next: {
            revalidate: 60
        }
    });

    if (!res.ok) {
        return null;
    }

    const data = await res.json();
    return data.data;
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const blog = await getBlog(id);

    if (!blog) {
        return {
            title: "المقال غير موجود",
            description: "عذراً، لم نتمكن من العثور على هذا المقال."
        };
    }

    return {
        title: blog.title,
        description: blog.content.substring(0, 150),
    };
}

export default async function BlogDetailPage({ params }) {
    const { id } = await params;
    
    const [blog, authData] = await Promise.all([
        getBlog(id),
        getUser()
    ]);
    
    if (!blog) {
        notFound();
    }
    
    const user = authData?.user || null;
    const token = authData?.token || null;

    return <BlogDetail blog={blog} user={user} token={token} />;
}
