"use client";

import Link from 'next/link';
import { useActionState } from 'react'


const Login = ({ action }) => {

    const [state, formAction, pending] = useActionState(action, {error: null})


  return (
    <div className="auth-container">
      <form className="auth-form" action={formAction} >
        <h2>تسجيل الدخول</h2>
        {state?.error && <div className="error-msg">{state.error}</div>}
        <div className="form-group">
          <label>البريد الإلكتروني</label>
          <input
            type="email"
            name='email'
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
          {pending ? 'جاري الدخول...' : 'دخول'}
        </button>
        <p>ليس لديك حساب؟ <Link href="/register">سجل الآن</Link></p>
      </form>
    </div>
  );
};

export default Login;
