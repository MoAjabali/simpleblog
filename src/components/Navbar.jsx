import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">مدونتي البسيطة</Link>
        <div className="nav-links">
          <Link to="/">الرئيسية</Link>
          {user ? (
            <>
              <Link to="/create">إضافة منشور</Link>
              <span className="user-name">مرحباً، {user.full_name}</span>
              <button onClick={handleLogout} className="btn-logout">تسجيل الخروج</button>
            </>
          ) : (
            <>
              <Link to="/login">تسجيل الدخول</Link>
              <Link to="/register">إنشاء حساب</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
