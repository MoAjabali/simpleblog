import { API_ENDPOINTS, API_BASE_URL } from "@config/api";

export default async function sitemap() {
  const baseUrl = API_BASE_URL;

  const res = await fetch(API_ENDPOINTS.BLOGS);
  const blogs = res.ok ? (await res.json()).data : [];

  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.id}`,
    lastModified: new Date(blog.updated_at || blog.created_at),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    ...blogUrls,
  ];
}
