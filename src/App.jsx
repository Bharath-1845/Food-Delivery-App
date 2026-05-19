import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import RestaurantDashboard from './pages/RestaurantDashboard.jsx';
import Menu from './pages/Menu.jsx';
import OrderStatus from './pages/OrderStatus.jsx';
import Checkout from './pages/Checkout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import CartDrawer from './components/CartDrawer.jsx';

export default function App() {
  return (
    <>
      <CartDrawer />
      <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/customer-dashboard" element={
        <ProtectedRoute allowedRole="customer">
          <CustomerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/restaurant/:id" element={
        <ProtectedRoute allowedRole="customer">
          <Menu />
        </ProtectedRoute>
      } />
      <Route path="/checkout" element={
        <ProtectedRoute allowedRole="customer">
          <Checkout />
        </ProtectedRoute>
      } />
      <Route path="/order/:id" element={
        <ProtectedRoute allowedRole="customer">
          <OrderStatus />
        </ProtectedRoute>
      } />
      <Route path="/restaurant-dashboard" element={
        <ProtectedRoute allowedRole="restaurant">
          <RestaurantDashboard />
        </ProtectedRoute>
      } />
    </Routes>
    </>
  );
}
