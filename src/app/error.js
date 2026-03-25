'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="error-container container" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '60vh',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚠️</div>
      <h2>عذراً، حدث خطأ غير متوقع</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        لقد واجهنا مشكلة أثناء تحميل هذه الصفحة. يمكنك محاولة إعادة التحميل أو العودة للرئيسية.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          className="btn-primary"
          onClick={() => reset()}
          style={{ width: 'auto', padding: '0.8rem 2rem' }}
        >
          إعادة المحاولة
        </button>
        <Link href="/" className="btn-edit" style={{ padding: '0.8rem 2rem' }}>
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
