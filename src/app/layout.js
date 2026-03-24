import "./globals.css";
import "./app.css";
import Navbar from "@components/Navbar";
import { cookies } from "next/headers";
import AuthInitializer from "@components/AuthInitializer";
import Providers from "@components/Providers";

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
    <html lang="en">
      <body className="antialiased">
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
