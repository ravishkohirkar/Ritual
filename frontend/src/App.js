import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { Toaster } from 'sonner';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import '@/App.css';

import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';

import AdminDashboard from '@/pages/admin/AdminDashboard';

import UserDashboard from '@/pages/user/UserDashboard';
import AIChat from '@/pages/user/AIChat';
import RitualsLibrary from '@/pages/user/RitualsLibrary';
import Journeys from '@/pages/user/Journeys';
import Patterns from '@/pages/user/Patterns';
import DailyInspiration from '@/pages/user/DailyInspiration';
import Streaks from '@/pages/user/Streaks';
import Gratitude from '@/pages/user/Gratitude';
import EmergencyCalm from '@/pages/user/EmergencyCalm';

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF9]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={user.is_admin ? "/admin" : "/dashboard"} replace /> : <Landing />} />
      <Route path="/login" element={!user ? <Login /> : <Navigate to={user.is_admin ? "/admin" : "/dashboard"} replace />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" replace />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* User Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/chat"
        element={
          <ProtectedRoute>
            <AIChat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/rituals"
        element={
          <ProtectedRoute>
            <RitualsLibrary />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/journeys"
        element={
          <ProtectedRoute>
            <Journeys />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/patterns"
        element={
          <ProtectedRoute>
            <Patterns />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/inspiration"
        element={
          <ProtectedRoute>
            <DailyInspiration />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/streaks"
        element={
          <ProtectedRoute>
            <Streaks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/gratitude"
        element={
          <ProtectedRoute>
            <Gratitude />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/emergency"
        element={
          <ProtectedRoute>
            <EmergencyCalm />
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <div className="App">
      <div className="noise-overlay" />
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </LanguageProvider>
    </div>
  );
}

export default App;