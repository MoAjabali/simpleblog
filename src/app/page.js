import BlogList from "@components/BlogList";
import { cookies } from "next/headers";

async function getBlogs() {
  const res = await fetch("http://localhost:80/api/blogs/", {
    next: {
      revalidate: 60 
    }
  })

  if (!res.ok) {
    return null;
  }

  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const cookieStore = await cookies();
  const blogs = await getBlogs();
  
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
  
  return (
    <BlogList blogs={blogs} user={user} token={token}/>
  );
}
