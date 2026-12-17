import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute() {
    const { user, isLoading } = useContext(AuthContext);

    // Wait until authentication check finishes
    if (isLoading) {
        return <p>Loading.....</p>
    }

    // Wait unauthenticated finish
    if (!user) {
        return <Navigate to ="/login" replace />;
    }

    // Allow authenticated users
    return <Outlet />
}

export default ProtectedRoute;