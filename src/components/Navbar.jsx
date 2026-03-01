"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const router = useRouter();
  const user = {
    id: 1,
		username: "moajabali",
		email: "moajabali@gmail.com",
		password: null,
		full_name: "محمد الجبلي",
		created_at: "2026-02-14 12:55:32",
		updated_at: null
  }
  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">مدونتي البسيطة</Link>
        <div className="nav-links">
          <Link href="/">الرئيسية</Link>
          {user ? (
            <>
              <Link href="/create">إضافة منشور</Link>
              <span className="user-name">مرحباً، {user.full_name}</span>
              <button onClick={handleLogout} className="btn-logout">تسجيل الخروج</button>
            </>
          ) : (
            <>
              <Link href="/login">تسجيل الدخول</Link>
              <Link href="/register">إنشاء حساب</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
