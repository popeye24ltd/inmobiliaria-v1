import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import PropertyDetail from "./pages/PropertyDetail";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import PublishProperty from "./pages/PublishProperty";
import Login from "./pages/Login";
import styles from "./App.module.css";

export const App = () => {
  return (
    <BrowserRouter>
      <div className={styles.appLayout}>
        <Navbar />
        <div className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            {/* Inicio de Sesión y Registro */}
            <Route path="/login" element={<Login />} />
            {/* Rutas de Clientes */}
            <Route path="/client/dashboard" element={<ClientDashboard />} />
            {/* Rutas de Vendedores */}
            <Route path="/seller/dashboard" element={<SellerDashboard />} />
            <Route path="/seller/publish" element={<PublishProperty />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
