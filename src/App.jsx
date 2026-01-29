import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import BlogList from './components/BlogList';
import BlogForm from './components/BlogForm';
import BlogDetail from './components/BlogDetail';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<BlogList />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/create" element={<BlogForm />} />
              <Route path="/edit/:id" element={<BlogForm />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
            </Routes>
          </main>
          <footer className="footer">
            <p>&copy; 2026 نظام المدونة البسيط</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
