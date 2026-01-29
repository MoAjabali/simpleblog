import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BlogDetail = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchBlog = async () => {
    try {
      const response = await api.get(`/blogs/${id}`);
      setBlog(response.data.data);
    } catch {
      setError('المنشور غير موجود');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
      try {
        await api.delete(`/blogs/${id}`);
        navigate('/');
      } catch {
        alert('فشل حذف المنشور');
      }
    }
  };

  if (loading) return <div className="loading">جاري التحميل...</div>;
  if (error) return <div className="error-container">{error}</div>;

  return (
    <div className="blog-detail container">
      <Link to="/" className="btn-back">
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
            <Link to={`/edit/${blog.id}`} className="btn-edit">تعديل المقال</Link>
            <button onClick={handleDelete} className="btn-delete">حذف المقال</button>
          </div>
        )}
      </article>
    </div>
  );
};

export default BlogDetail;
