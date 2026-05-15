import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
    const token = localStorage.getItem('token');
    
    // Jika tidak ada token, arahkan ke halaman login
    return token ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
