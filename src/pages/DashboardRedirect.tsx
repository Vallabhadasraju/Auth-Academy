import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import StudentDashboard from './StudentDashboard';

const DashboardRedirect = () => {
  const { user } = useAuth();

  if (!user) {
    return null; // This should be handled by ProtectedRoute
  }

  return user.role === 'admin' ? <AdminDashboard /> : <StudentDashboard />;
};

export default DashboardRedirect;