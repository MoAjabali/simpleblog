import BlogDetail from "@components/BlogDetail";
import { cookies } from "next/headers";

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
    const blog = await getBlog(id);
    
    const cookieStore = await cookies();
    const token = cookieStore.get("auth")?.value;
    let user = null;
    if(token){
        const userRes = await fetch("http://localhost:80/api/me/", { 
            headers : {
            Authorization: `Bearer ${token}`,  
            }
        })
        user = await userRes.json();
        user = user.data;
    }

    if (!blog) {
        return <div className="error-container">المنشور غير موجود</div>;
    }

    return <BlogDetail blog={blog} user={user} token={token} />;
}
