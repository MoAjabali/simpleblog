export default async function sitemap() {
  const baseUrl = 'http://localhost:3000';

  const res = await fetch("http://localhost:80/api/blogs/");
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
