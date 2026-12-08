import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Home,
  Compass,
  Phone,
  Box,
  Heart,
  Building2,
  PlusCircle,
  ShieldCheck,
  LogIn,
  LogOut
} from "lucide-react";
import { logout } from "../../store/authSlice";
import styles from "./Navbar.module.css";

export const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, favorites } = useSelector((state) => state.auth);

  const isAdmin = currentUser?.role === "admin";
  const isClient = currentUser?.role === "client";
  const isSeller = currentUser?.role === "seller";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const getRoleBadgeLabel = () => {
    if (isAdmin) return "ADMINISTRADOR";
    if (isSeller) return "VENDEDOR";
    return "CLIENTE";
  };

  const getDashboardUrl = () => {
    if (isAdmin) return "/admin";
    if (isSeller) return "/seller/dashboard";
    return "/client/dashboard";
  };

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        <Box className={styles.brandIcon} size={28} />
        <span>InmoVision</span>
        <span className={styles.badge360}>360° VR</span>
      </Link>

      <nav className={styles.links}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
        >
          <Home size={18} />
          Inicio
        </NavLink>
        <NavLink
          to="/catalog"
          className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
        >
          <Compass size={18} />
          Catálogo 360°
        </NavLink>

        {isAuthenticated && isClient && (
          <NavLink
            to="/client/dashboard"
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
          >
            <Heart size={18} />
            Mis Favoritos ({favorites.length})
          </NavLink>
        )}

        {isAuthenticated && isSeller && (
          <>
            <NavLink
              to="/seller/dashboard"
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
            >
              <Building2 size={18} />
              Panel Vendedor
            </NavLink>
            <NavLink
              to="/seller/publish"
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
            >
              <PlusCircle size={18} />
              Publicar Inmueble
            </NavLink>
          </>
        )}

        {isAuthenticated && isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
          >
            <ShieldCheck size={18} />
            Gestión Admin (Vendedores)
          </NavLink>
        )}

        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? `${styles.link} ${styles.activeLink}` : styles.link)}
        >
          <Phone size={18} />
          Contacto
        </NavLink>
      </nav>

      <div className={styles.actions}>
        {isAuthenticated && currentUser ? (
          <>
            <Link
              to={getDashboardUrl()}
              className={styles.userBadge}
              title={`Ir a mi panel`}
            >
              <img src={currentUser.avatar} alt={currentUser.name} className={styles.avatar} />
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                <span>{currentUser.name.split(" ")[0]}</span>
                <small style={{ fontSize: "0.68rem", color: isAdmin ? "#818cf8" : isSeller ? "#f59e0b" : "var(--primary)", fontWeight: 800 }}>
                  {getRoleBadgeLabel()}
                </small>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className={styles.logoutBtn}
              title="Cerrar sesión"
            >
              <LogOut size={16} /> Salir
            </button>
          </>
        ) : (
          <Link to="/login" className={styles.portalBtn}>
            <LogIn size={16} />
            Iniciar Sesión
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
