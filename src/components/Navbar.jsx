"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@context/AuthContext';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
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
