import Link from 'next/link';
import { BlogDeleteBtn } from './BlogDeleteBtn';

const BlogList = async ({ user }) => {  
  const res = await fetch("http://localhost:80/api/blogs/", {
    next: {
      revalidate: 3600 
    }
  })
  let blogs = await res.json();
  blogs = blogs.data;

  return (
    <div className="blog-list container">
      <header className="list-header">
        <h1>آخر المنشورات</h1>
        <p>استكشف أحدث المقالات والأفكار من مجتمعنا</p>
      </header>

      {blogs.length > 0 ? (
        <div className="blogs-grid">
          {blogs.map(blog => (
            <div key={blog.id} className="blog-card">
              <h3>{blog.title}</h3>
              <div className="author">
                <span className="author-icon">👤</span>
                <span>{blog.author}</span>
                <span className="date"> • {new Date(blog.created_at).toLocaleDateString('ar-EG')}</span>
              </div>
              <p className="excerpt">{blog.content.substring(0, 120)}...</p>
              <div className="card-actions">
                <Link href={`/blog/${blog.id}`} className="btn-secondary">اقرأ المزيد</Link>
                {user && user.id === blog.user_id && (
                  <>
                    <Link href={`/edit/${blog.id}`} className="btn-edit">تعديل</Link>
                    <BlogDeleteBtn id={blog.id} />  
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>لا توجد منشورات حالياً</h2>
          <p>كن أول من ينشر مقالاً في المدونة!</p>
          {user && <Link href="/create" className="btn-primary" style={{ maxWidth: '200px', marginTop: '1rem' }}>إضافة منشور</Link>}
        </div>
      )}
    </div>
  );
};

export default BlogList;
