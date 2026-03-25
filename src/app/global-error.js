'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          textAlign: 'center',
          backgroundColor: '#f1f5f9',
          fontFamily: 'sans-serif'
        }}>
          <h1 style={{ color: '#0f172a' }}>عذراً، حدث خطأ فادح في الموقع</h1>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>نعتذر عن هذا الإزعاج. يرجى إعادة المحاولة.</p>
          <button
            onClick={() => reset()}
            style={{
              padding: '0.8rem 2rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            إعادة تحميل الموقع
          </button>
        </div>
      </body>
    </html>
  );
}
