import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProductEngineering from './pages/ProductEngineering.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/product-engineering" replace />} />
        <Route path="/product-engineering" element={<ProductEngineering />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
