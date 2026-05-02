import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { UserProvider, useUser } from './context/UserContext';
import Layout    from './components/Layout';
import SetupPage from './pages/SetupPage';
import Dashboard from './pages/Dashboard';
import WorkoutPage  from './pages/WorkoutPage';
import DietPage     from './pages/DietPage';
import ChatPage     from './pages/ChatPage';
import ProgressPage from './pages/ProgressPage';
import ProfilePage  from './pages/ProfilePage';

function ProtectedRoute({ children }) {
  const { userId } = useUser();
  return userId ? children : <Navigate to="/" replace />;
}

function AppRoutes() {
  const { userId } = useUser();

  return (
    <Routes>
      {/* Public: setup */}
      <Route path="/" element={userId ? <Navigate to="/dashboard" replace /> : <SetupPage />} />

      {/* Protected app routes */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workout"   element={<WorkoutPage />} />
        <Route path="/diet"      element={<DietPage />} />
        <Route path="/chat"      element={<ChatPage />} />
        <Route path="/progress"  element={<ProgressPage />} />
        <Route path="/profile"   element={<ProfilePage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'rgba(10,22,40,0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              fontSize: '13px',
              fontFamily: 'Inter, sans-serif',
            },
            success: {
              iconTheme: { primary: '#22c55e', secondary: '#050b12' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#050b12' },
            },
          }}
        />
      </BrowserRouter>
    </UserProvider>
  );
}
