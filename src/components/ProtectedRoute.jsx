import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { user, loading } = useAuth();

    if (loading) return (
        <div className="min-h-screen bg-[#1E1F3A] flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-[#F4A6B8] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!user) return <Navigate to="/login" replace />;
    if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
    if (!adminOnly && user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;

    return children;
};

export default ProtectedRoute;
