import "./globals.css";
import "./app.css";
import Navbar from "@components/Navbar";
import { cookies } from "next/headers";
import AuthInitializer from "@components/AuthInitializer";
import Providers from "@components/Providers";
import { Toaster } from 'sonner';

export const metadata = {
  title: "مدونتي",
  description: "Simple Blog App, using Next.js 15 and API. مدونتي, نظام المدونة البسيط, مبني بـ Next.js و API.",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  let user = null;

  if (token) {
    try {
      const res = await fetch("http://localhost:80/api/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        user = data.data;
      }
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  }

  return (
    <html lang="ar" dir="rtl">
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
