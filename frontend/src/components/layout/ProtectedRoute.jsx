import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // Check if token exists in localStorage (mocking JWT auth block)
    const token = localStorage.getItem('token');
    
    if (!token) {
        // Redirection logic if not authenticated
        return <Navigate to="/signin" replace />;
    }
    
    return children;
};

export default ProtectedRoute;
