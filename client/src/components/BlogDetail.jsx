import Link from 'next/link';
import { BlogDeleteBtn } from '@components/BlogDeleteBtn';

const BlogDetail = ({ blog, user, token }) => {
  return (
    <div className="blog-detail container">
      <Link href="/" className="btn-back">
        <span style={{ marginLeft: '8px' }}>←</span> العودة للرئيسية
      </Link>
      <article>
        <header className="post-header">
          <h1>{blog.title}</h1>
          <div className="meta">
            <div className="meta-item">
              <span className="icon">👤</span>
              <span>الكاتب: <strong>{blog.author}</strong></span>
            </div>
            <div className="meta-item">
              <span className="icon">📅</span>
              <span>نشر في: {new Date(blog.created_at).toLocaleDateString('ar-EG')}</span>
            </div>
          </div>
        </header>

        <div className="content">
          {blog.content.split('\n').map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>

        {user && user.id === blog.user_id && (
          <div className="actions">
            <Link href={`/edit/${blog.id}`} className="btn-edit">تعديل المقال</Link>
            <BlogDeleteBtn id={blog.id} token={token} />
          </div>
        )}
      </article>
    </div>
  );
};

export default BlogDetail;
