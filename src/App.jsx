import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import UserLogin from './pages/UserLogin';
import AdminLogin from './pages/AdminLogin';
import UserDashboard from './pages/UserDashboard';
import Chapter1 from './pages/Chapter1';
import Chapter2 from './pages/Chapter2';
import Chapter3 from './pages/Chapter3';
import Chapter4 from './pages/Chapter4';
import Completion from './pages/Completion';
import AdminDashboard from './pages/AdminDashboard';
import AdminContent from './pages/AdminContent';
import AdminUsers from './pages/AdminUsers';
import SpecialPage from './pages/SpecialPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* User Protected */}
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/chapter/1" element={<ProtectedRoute><Chapter1 /></ProtectedRoute>} />
          <Route path="/chapter/2" element={<ProtectedRoute><Chapter2 /></ProtectedRoute>} />
          <Route path="/chapter/3" element={<ProtectedRoute><Chapter3 /></ProtectedRoute>} />
          <Route path="/chapter/4" element={<ProtectedRoute><Chapter4 /></ProtectedRoute>} />
          <Route path="/completion" element={<ProtectedRoute><Completion /></ProtectedRoute>} />
          <Route path="/special" element={<ProtectedRoute><SpecialPage /></ProtectedRoute>} />

          {/* Admin Protected */}
          <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/content" element={<ProtectedRoute adminOnly><AdminContent /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
