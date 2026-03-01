import "./globals.css";
import "./app.css";
import Navbar from "@components/Navbar";

export const metadata = {
  title: "مدونتي",
  description: "Simple Blog App, using Next.js 15 and API. مدونتي, نظام المدونة البسيط, مبني بـ Next.js و API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <footer className="footer">
            <p>&copy; 2026 نظام المدونة البسيط</p>
          </footer>
      </body>
    </html>
  );
}
