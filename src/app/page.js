import BlogList from "@components/BlogList";
import { getUser } from "@/services/auth";
import { API_ENDPOINTS } from "@config/api";

async function getBlogs() {
  const res = await fetch(API_ENDPOINTS.BLOGS, {
    next: {
      revalidate: 60 
    }
  })

  if (!res.ok) {
    return [];
  }

  const data = await res.json();
  return data.data || [];
}

export default async function Home() {
  const [blogs, authData] = await Promise.all([
    getBlogs(),
    getUser()
  ]);
  
  const user = authData?.user || null;
  const token = authData?.token || null;  
  return (
    <BlogList blogs={blogs} user={user} token={token}/>
  );
}
