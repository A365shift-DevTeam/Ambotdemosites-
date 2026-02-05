import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Jewelry from './pages/Jewelry';
import Ambot from './pages/Ambot';
import Cars from './pages/Cars';
import Perfume from './pages/Perfume';
import Technology from './pages/Technology';
import './styles/index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/jewelry" replace />} />
          <Route path="jewelry" element={<Jewelry />} />
          <Route path="ambot" element={<Ambot />} />
          <Route path="cars" element={<Cars />} />
          <Route path="perfume" element={<Perfume />} />
          <Route path="technology" element={<Technology />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
