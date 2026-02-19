"use client";

import React, { useState, useEffect, use } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '@services/api';

const BlogForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const isEdit = !!id;

  const fetchBlog = async () => {
    try {
      const response = await api.get(`/blogs/${id}`);
      const blog = response.data.data;
      setTitle(blog.title);
      setContent(blog.content);
    } catch {
      setError('فشل تحميل بيانات المنشور');
    }
  };

  useEffect(() => {
    if (isEdit) {
      fetchBlog();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEdit]);

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 5) {
      setError('العنوان يجب أن يكون 5 أحرف على الأقل');
      return;
    }

    if (content.trim().length < 20) {
      setError('المحتوى يجب أن يكون 20 حرفاً على الأقل');
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/blogs/${id}`, { title, content });
      } else {
        await api.post('/blogs', { title, content });
      }
      router.push('/');
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ ما');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container container">
      <form className="blog-form" onSubmit={handleSubmit}>
        <h2>{isEdit ? 'تعديل المنشور' : 'إضافة منشور جديد'}</h2>
        {error && <div className="error-msg">{error}</div>}
        <div className="form-group">
          <label>العنوان</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>المحتوى</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="10"
          ></textarea>
        </div>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'جاري الحفظ...' : (isEdit ? 'تحديث' : 'نشر')}
        </button>
      </form>
    </div>
  );
};

export default BlogForm;
