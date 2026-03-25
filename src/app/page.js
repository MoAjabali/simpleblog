import BlogList from "@components/BlogList";
import { getUser } from "@services/auth";

async function getBlogs() {
  const res = await fetch("http://localhost:80/api/blogs/", {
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
