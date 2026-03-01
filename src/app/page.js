import BlogList from "@components/BlogList";
import { cookies } from "next/headers";

export default async function Home() {
   const cookieStore = await cookies();
    const userCookie = cookieStore.get("user")?.value;

    const user = userCookie ? JSON.parse(userCookie) : null;

  return (
    <BlogList user={user} />
  );
}
