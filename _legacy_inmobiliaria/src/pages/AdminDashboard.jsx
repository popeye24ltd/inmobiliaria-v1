import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Building2,
  Eye,
  Users,
  TrendingUp,
  UserPlus,
  Shield,
  Trash2,
  CheckCircle,
  Mail,
  Phone,
  Briefcase
} from "lucide-react";
import { createSellerByAdmin, deleteSellerByAdmin } from "../store/authSlice";
import styles from "./AdminDashboard.module.css";

export const AdminDashboard = () => {
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.properties.list);
  const { sellersList, currentUser } = useSelector((state) => state.auth);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [sellerName, setSellerName] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [sellerPassword, setSellerPassword] = useState("123");
  const [sellerAgency, setSellerAgency] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [successNotice, setSuccessNotice] = useState(false);

  const handleCreateSeller = (e) => {
    e.preventDefault();
    dispatch(
      createSellerByAdmin({
        name: sellerName,
        email: sellerEmail,
        password: sellerPassword,
        agency: sellerAgency,
        phone: sellerPhone
      })
    );
    setSuccessNotice(true);
    setSellerName("");
    setSellerEmail("");
    setSellerAgency("");
    setSellerPhone("");
    setTimeout(() => {
      setSuccessNotice(false);
      setShowCreateModal(false);
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--primary)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.25rem" }}>
            <Shield size={18} /> Panel Exclusivo del Administrador
          </div>
          <h1 className={styles.title}>Gestión de Vendedores e Inventario</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>
            Control de usuarios con permisos de vendedor, analítica 360° y catálogo global
          </p>
        </div>

        <button
          type="button"
          style={{
            background: "var(--primary)",
            color: "white",
            padding: "0.8rem 1.4rem",
            borderRadius: "var(--radius-md)",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            boxShadow: "var(--shadow-sm)"
          }}
          onClick={() => setShowCreateModal(true)}
        >
          <UserPlus size={18} /> Crear Nuevo Vendedor
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}><Building2 size={24} /></div>
          <div>
            <div className={styles.statNumber}>{properties.length}</div>
            <div className={styles.statLabel}>Propiedades Registradas</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: "#ecfdf5", color: "#10b981" }}>
            <Users size={24} />
          </div>
          <div>
            <div className={styles.statNumber}>{sellersList.length}</div>
            <div className={styles.statLabel}>Vendedores / Agentes</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: "#fef3c7", color: "#d97706" }}>
            <Eye size={24} />
          </div>
          <div>
            <div className={styles.statNumber}>1,420</div>
            <div className={styles.statLabel}>Visitas Virtuales 360°</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: "#f3e8ff", color: "#9333ea" }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div className={styles.statNumber}>3.8x</div>
            <div className={styles.statLabel}>Retención de Clientes</div>
          </div>
        </div>
      </div>

      {/* SECCIÓN EXCLUSIVA: VENDEDORES CREADOS POR EL ADMINISTRADOR */}
      <div className={styles.tableCard} style={{ marginBottom: "2.5rem" }}>
        <div className={styles.tableHeader}>
          <div>
            <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>
              Cuentas de Vendedores Autorizados
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
              Solo los usuarios en esta lista pueden publicar inmuebles y gestionar recorridos 360°
            </p>
          </div>
          <span style={{ background: "#eff6ff", color: "var(--primary)", padding: "0.3rem 0.8rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: 700 }}>
            {sellersList.length} Vendedores Activos
          </span>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Agente / Vendedor</th>
              <th>Contacto</th>
              <th>Agencia Inmobiliaria</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sellersList.map((seller) => (
              <tr key={seller.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <img
                      src={seller.avatar}
                      alt={seller.name}
                      style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div>
                      <strong>{seller.name}</strong>
                      <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>ID: {seller.id}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", fontSize: "0.85rem" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <Mail size={13} color="var(--primary)" /> {seller.email}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "var(--text-muted)" }}>
                      <Phone size={13} /> {seller.phone || "+52 33 0000 0000"}
                    </span>
                  </div>
                </td>
                <td>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.88rem", fontWeight: 600 }}>
                    <Briefcase size={14} color="var(--text-muted)" />
                    {seller.agency || "Independiente"}
                  </span>
                </td>
                <td>
                  <span className={styles.badgeSuccess}>Autorizado</span>
                </td>
                <td>
                  <button
                    type="button"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      color: "#dc2626",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      padding: "0.35rem 0.65rem",
                      borderRadius: "6px",
                      background: "#fef2f2"
                    }}
                    onClick={() => dispatch(deleteSellerByAdmin(seller.id))}
                  >
                    <Trash2 size={14} /> Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SECCIÓN DE INVENTARIO */}
      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>Inventario Inmobiliario Global</h3>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Propiedad</th>
              <th>Ubicación</th>
              <th>Precio</th>
              <th>Tour 360°</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.id}</strong></td>
                <td>{p.title}</td>
                <td>{p.city} ({p.zone})</td>
                <td>${p.price.toLocaleString()} {p.currency}</td>
                <td>
                  {p.has360 ? (
                    <span className={styles.badgeSuccess}>Activo (Three.js)</span>
                  ) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Pendiente</span>
                  )}
                </td>
                <td>Disponible</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL PARA QUE EL ADMIN CREE UN VENDEDOR */}
      {showCreateModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            padding: "1.5rem"
          }}
          onClick={() => setShowCreateModal(false)}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "2rem",
              width: "100%",
              maxWidth: "520px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Dar de Alta Vendedor / Agente
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
              El administrador es el único facultado para habilitar cuentas con permisos de publicación de inmuebles.
            </p>

            {successNotice ? (
              <div style={{ textAlign: "center", padding: "2rem", color: "#15803d" }}>
                <CheckCircle size={48} style={{ margin: "0 auto 0.5rem" }} />
                <h3>¡Vendedor Creado y Autorizado!</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.3rem" }}>
                  Ya puede iniciar sesión en la plataforma con las credenciales asignadas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateSeller} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                    Nombre del Vendedor
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Rodrigo Santillán"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    style={{ width: "100%", padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid var(--border-color)", outline: "none", fontSize: "0.95rem" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                    Correo Electrónico (Usuario de Acceso)
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rodrigo@inmobiliaria.com"
                    value={sellerEmail}
                    onChange={(e) => setSellerEmail(e.target.value)}
                    style={{ width: "100%", padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid var(--border-color)", outline: "none", fontSize: "0.95rem" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                    Agencia o Inmobiliaria
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Keller Williams / Coldwell Banker"
                    value={sellerAgency}
                    onChange={(e) => setSellerAgency(e.target.value)}
                    style={{ width: "100%", padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid var(--border-color)", outline: "none", fontSize: "0.95rem" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                    Teléfono Celular
                  </label>
                  <input
                    type="tel"
                    placeholder="+52 33 1100 2200"
                    value={sellerPhone}
                    onChange={(e) => setSellerPhone(e.target.value)}
                    style={{ width: "100%", padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid var(--border-color)", outline: "none", fontSize: "0.95rem" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                    Contraseña Inicial Asignada
                  </label>
                  <input
                    type="text"
                    required
                    value={sellerPassword}
                    onChange={(e) => setSellerPassword(e.target.value)}
                    style={{ width: "100%", padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid var(--border-color)", outline: "none", fontSize: "0.95rem" }}
                  />
                </div>

                <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem" }}>
                  <button
                    type="button"
                    style={{ flex: 1, padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-color)", fontWeight: 600 }}
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    style={{ flex: 1, padding: "0.75rem", borderRadius: "8px", background: "var(--primary)", color: "white", fontWeight: 700 }}
                  >
                    Guardar Vendedor
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
