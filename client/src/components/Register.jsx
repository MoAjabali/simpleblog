"use client";

import Link from 'next/link';
import { useActionState, useEffect } from 'react';
import { toast } from 'sonner';

const Register = ({ action }) => {
  const [state, formAction, pending] = useActionState(action, { error: null });
  
  useEffect(() => {
    if(state?.error){
      toast.error(state?.error);
    }
  }, [state])

  return (
    <div className="auth-container">
      <form className="auth-form" action={formAction}>
        <h2>إنشاء حساب جديد</h2>
        {state?.error && <div className="error-msg">{state.error}</div>}
        <div className="form-group">
          <label>اسم المستخدم</label>
          <input
            type="text"
            name="username"
            required
          />
        </div>
        <div className="form-group">
          <label>الاسم الكامل</label>
          <input
            type="text"
            name="full_name"
            required
          />
        </div>
        <div className="form-group">
          <label>البريد الإلكتروني</label>
          <input
            type="email"
            name="email"
            required
          />
        </div>
        <div className="form-group">
          <label>كلمة المرور</label>
          <input
            type="password"
            name="password"
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? 'جاري التسجيل...' : 'تسجيل'}
        </button>
        <p>لديك حساب بالفعل؟ <Link href="/login">سجل دخولك</Link></p>
      </form>
    </div>
  );
};

export default Register;