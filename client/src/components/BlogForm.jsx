"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useParams, notFound } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { API_ENDPOINTS } from '@config/api';

const BlogForm = ({ token }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errorLocal, setErrorLocal] = useState('');
  
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const isEdit = !!id;
  const queryClient = useQueryClient();

  const { data: blogData, isFetching, error: fetchError } = useQuery({
    queryKey: ['blog', id],
    queryFn: async () => {
      const res = await fetch(`${API_ENDPOINTS.BLOGS}/${id}`);
      if (!res.ok) throw new Error("فشل في تحميل بيانات المقال");
      const resData = await res.json();
      return resData.data;
    },
    enabled: isEdit, 
  });

  useEffect(() => {
    if (blogData) {
      setTitle(blogData.title);
      setContent(blogData.content);
    }
  }, [blogData]);

  const mutation = useMutation({
    mutationFn: async (formData) => {
      const url = isEdit 
        ? `${API_ENDPOINTS.BLOGS}/${id}` 
        : API_ENDPOINTS.BLOGS;
      
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || "حدث خطأ في العملية");
      return resData.data;
    },
    onSuccess: () => {
      toast.success(isEdit ? "تم تحديث المنشور بنجاح" : "تم نشر المنشور بنجاح");
      queryClient.invalidateQueries({ queryKey: ['blog', id] });
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      router.push('/');
      router.refresh();
    },
    onError: (err) => {
      err.message
      toast.error(err.message=="Unauthorized"? "يرجى تسجيل الدخول أولاً" : err.message || 'حدث خطأ ما');
      setErrorLocal(err.message=="Unauthorized"? "يرجى تسجيل الدخول أولاً" :  err.message || 'حدث خطأ ما');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorLocal('');

    if (title.trim().length < 5) {
      setErrorLocal('العنوان يجب أن يكون 5 أحرف على الأقل');
      toast.error('العنوان يجب أن يكون 5 أحرف على الأقل');
      return;
    }

    if (content.trim().length < 20) {
      setErrorLocal('المحتوى يجب أن يكون 20 حرفاً على الأقل');
      toast.error('المحتوى يجب أن يكون 20 حرفاً على الأقل');
      return;
    }

    mutation.mutate({ title, content });
  };

  const submitting = mutation.isPending;
  const errorMsg = errorLocal || fetchError?.message;

  if (isEdit && isFetching && !blogData) {
    return <div className="loading container">جاري التحميل...</div>;
  }
  if(isEdit && !blogData && fetchError){
    notFound();
  }

  return (
    <div className="form-container container">
      <form className="blog-form" onSubmit={handleSubmit}>
        <h2>{isEdit ? 'تعديل المنشور' : 'إضافة منشور جديد'}</h2>
        {errorMsg && <div className="error-msg" style={{color: 'red'}}>{errorMsg}</div>}
        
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

        <button type="submit" className="btn-primary" disabled={submitting || !token}>
          {!token ? "يجب تسجيل الدخول أولاً" : (submitting ? 'جاري الحفظ...' : (isEdit ? 'تحديث' : 'نشر'))}
        </button>
      </form>
    </div>
  );
};

export default BlogForm;