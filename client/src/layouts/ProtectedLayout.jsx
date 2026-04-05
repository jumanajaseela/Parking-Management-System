// src/layouts/ProtectedLayout.jsx
import { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from './Navbar';

export default function ProtectedLayout({ allowedRoles }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || (allowedRoles && !allowedRoles.includes(user.role))) {
      navigate('/login');
    }
  }, [user, allowedRoles, navigate]);

  if (!user) return null;

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
