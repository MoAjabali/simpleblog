import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await api.get('/blogs');
      setBlogs(response.data.data);
    } catch {
      console.error('Error fetching blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
      try {
        await api.delete(`/blogs/${id}`);
        setBlogs(blogs.filter(blog => blog.id !== id));
      } catch {
        alert('فشل حذف المنشور');
      }
    }
  };

  if (loading) return <div className="loading">جاري التحميل...</div>;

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
                <Link to={`/blog/${blog.id}`} className="btn-secondary">اقرأ المزيد</Link>
                {user && user.id === blog.user_id && (
                  <>
                    <Link to={`/edit/${blog.id}`} className="btn-edit">تعديل</Link>
                    <button onClick={() => handleDelete(blog.id)} className="btn-delete">حذف</button>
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
          {user && <Link to="/create" className="btn-primary" style={{ maxWidth: '200px', marginTop: '1rem' }}>إضافة منشور</Link>}
        </div>
      )}
    </div>
  );
};

export default BlogList;
