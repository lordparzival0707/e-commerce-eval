import { useState } from 'react'
import './App.css'
import './index.css'
import { Link } from "react-router-dom"

import { Routes, Route } from "react-router-dom"
import Template from "./Template"
import AdminLayout from "./AdminLayout"
import HomePage from "./pages/HomePage"
import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderConfirmationPage from "./pages/OrderConfirmationPage"
import OrdersPage from "./pages/OrdersPage"
import AdminLoginPage from "./pages/AdminLoginPage"
import AdminResetPage from "./pages/AdminResetPage"
import AdminImportPage from "./pages/AdminImportPage"
import PrivateRoute from "./PrivateRoute"
import CustomerLogin from "./pages/CustomerLogin"

function App() {

  // state (donnees)

  // comportement

  // affichage (render)

  return (
    <Routes>
      {/* Frontoffice Routes */}
      <Route element={<Template />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:id" element={<ProductListPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/login" element={<CustomerLogin />} />
      </Route>

      {/* Backoffice Login */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Backoffice Routes Protected */}
      <Route element={<PrivateRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminResetPage />} />
          <Route path="products" element={<div className="bg-white p-8 rounded-2xl shadow-sm border border-base-300"><h1 className="text-2xl font-bold">Gestion des Produits</h1><p className="mt-4">Liste des produits à venir...</p></div>} />
          <Route path="categories" element={<div className="bg-white p-8 rounded-2xl shadow-sm border border-base-300"><h1 className="text-2xl font-bold">Gestion des Catégories</h1><p className="mt-4">Liste des catégories à venir...</p></div>} />
          <Route path="orders" element={<div className="bg-white p-8 rounded-2xl shadow-sm border border-base-300"><h1 className="text-2xl font-bold">Gestion des Commandes</h1><p className="mt-4">Liste des commandes à venir...</p></div>} />
          <Route path="import" element={<AdminImportPage />} />
        </Route>
      </Route>
    </Routes>
  );

}

export default App
