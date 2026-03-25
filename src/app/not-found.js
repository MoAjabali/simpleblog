import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found-container container" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '60vh',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '6rem', margin: 0, color: 'var(--primary)' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>عذراً، الصفحة غير موجودة</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '500px' }}>
        يبدو أنك حاولت الوصول إلى رابط غير موجود أو تم نقله. تأكد من الرابط أو عد إلى الصفحة الرئيسية.
      </p>
      <Link href="/" className="btn-primary" style={{ padding: '0.8rem 2rem' }}>
        العودة للرئيسية
      </Link>
    </div>
  );
}
