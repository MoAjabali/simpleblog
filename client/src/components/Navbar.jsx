"use client";

import React from 'react';
import Link from 'next/link';
import useStore from '@context/store';
import { logout as logoutAction } from '@app/login/actions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const { user, clearAuth } = useStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    clearAuth();
    toast.success("تم تسجيل الخروج بنجاح");
    router.refresh();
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
              <button 
                onClick={handleLogout} 
                className="btn-logout"
                aria-label="تسجيل الخروج من الحساب"
              >
                تسجيل الخروج
              </button>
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
