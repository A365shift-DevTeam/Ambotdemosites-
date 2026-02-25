import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Jewelry from './pages/Jewelry';

import Cars from './pages/Cars';
import Perfume from './pages/Perfume';
import Technology from './pages/Technology';
import Furniture from './pages/Furniture';
import Ambot from './pages/Ambot';
import Login from './pages/Login';
import './styles/index.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/jewelry" replace />} />
            <Route path="jewelry" element={<Jewelry />} />
            <Route path="cars" element={<Cars />} />
            <Route path="perfume" element={<Perfume />} />
            <Route path="technology" element={<Technology />} />
            <Route path="furniture" element={<Furniture />} />
            <Route path="ambot" element={<Ambot />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
