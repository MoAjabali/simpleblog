export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/create', '/edit/'],
    },
    sitemap: 'http://localhost:3000/sitemap.xml',
  }
}
