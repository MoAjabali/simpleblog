import "@app/app.css";
import Navbar from "@components/Navbar";
import AuthInitializer from "@components/AuthInitializer";
import Providers from "@components/Providers";
import GlobalModal from "@components/GlobalModal";
import { Toaster } from 'sonner';
import { getUser } from "@services/auth";
import { Alexandria } from 'next/font/google';

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'auto',
});

export const metadata = {
  title: "مدونتي",
  description: "Simple Blog App, using Next.js 15 and API. مدونتي, نظام المدونة البسيط, مبني بـ Next.js و API.",
};

export default async function RootLayout({ children }) {
  const authData = await getUser();
  const user = authData?.user || null;
  const token = authData?.token || null;

  return (
    <html lang="ar" dir="rtl" className={alexandria.className}>
      <body className="antialiased">
          <Toaster 
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast: '!bg-[var(--card-bg)] !border !border-[var(--border)] !rounded-[var(--radius)] !shadow-lg !p-4',
                title: '!text-[var(--text-main)] !font-bold',
                description: '!text-[var(--text-muted)] !text-sm',
              }
            }}
          />
          <GlobalModal />
          <AuthInitializer user={user} token={token} />
          <Providers>
            <Navbar />
            <main className="main-content">
              {children}
            </main>
          </Providers>
          <footer className="footer">
            <p>&copy; 2026 نظام المدونة البسيط</p>
          </footer>
      </body>
    </html>
  );
}
