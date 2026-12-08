import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  Building2,
  Eye,
  CalendarCheck,
  TrendingUp,
  PlusCircle,
  Phone,
  Mail,
  Check,
  X
} from "lucide-react";
import { updateAppointmentStatus } from "../store/authSlice";
import styles from "./SellerDashboard.module.css";

export const SellerDashboard = () => {
  const dispatch = useDispatch();
  const { currentUser, appointments } = useSelector((state) => state.auth);
  const properties = useSelector((state) => state.properties.list);

  return (
    <div className={styles.container}>
      <div className={styles.sellerHeader}>
        <div className={styles.sellerProfile}>
          <img src={currentUser?.avatar} alt={currentUser?.name} className={styles.avatar} />
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800 }}>{currentUser?.name}</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              {currentUser?.agency} â€¢ {currentUser?.phone}
            </p>
            <span style={{ background: "#fef3c7", color: "#b45309", padding: "0.2rem 0.6rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: 700, display: "inline-block", marginTop: "0.35rem" }}>
              Panel de Agente Inmobiliario / Vendedor
            </span>
          </div>
        </div>

        <Link
          to="/seller/publish"
          style={{
            background: "var(--primary)",
            color: "white",
            padding: "0.75rem 1.5rem",
            borderRadius: "var(--radius-md)",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          <PlusCircle size={18} /> Publicar Nueva Propiedad 360Â°
        </Link>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: "#eff6ff", color: "var(--primary)" }}>
            <Building2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>{properties.length}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Inmuebles en Cartera</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: "#ecfdf5", color: "#10b981" }}>
            <Eye size={24} />
          </div>
          <div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>3,840</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Vistas a Recorridos 360Â°</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: "#fef3c7", color: "#d97706" }}>
            <CalendarCheck size={24} />
          </div>
          <div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>{appointments.length}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Citas de Clientes</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: "#f3e8ff", color: "#9333ea" }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>18.5%</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>ConversiÃ³n Tour a Cita</div>
          </div>
        </div>
      </div>

      <section className={styles.leadsSection}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Solicitudes de Citas y Visitas Guiadas</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Prospectos interesados que solicitaron interacciÃ³n en tus inmuebles 360Â°
            </p>
          </div>
        </div>

        <table className={styles.leadsTable}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Contacto</th>
              <th>Propiedad Solicitada</th>
              <th>Fecha y Hora</th>
              <th>Modalidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id}>
                <td><strong>{apt.clientName}</strong></td>
                <td>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.85rem" }}>
                      <Mail size={13} color="var(--primary)" /> {apt.clientEmail}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.85rem" }}>
                      <Phone size={13} color="var(--primary)" /> {apt.clientPhone}
                    </span>
                  </div>
                </td>
                <td>{apt.propertyTitle}</td>
                <td>{apt.date} a las {apt.time} hrs</td>
                <td>
                  <span style={{ background: "#eff6ff", color: "var(--primary)", padding: "0.2rem 0.6rem", borderRadius: "9999px", fontSize: "0.78rem", fontWeight: 700 }}>
                    {apt.type}
                  </span>
                </td>
                <td>
                  <span style={{ fontWeight: 700, color: apt.status === "Confirmada" ? "#16a34a" : "#d97706" }}>
                    {apt.status}
                  </span>
                </td>
                <td>
                  {apt.status !== "Confirmada" && (
                    <button
                      type="button"
                      style={{ background: "#22c55e", color: "white", padding: "0.35rem 0.75rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700, marginRight: "0.5rem" }}
                      onClick={() => dispatch(updateAppointmentStatus({ id: apt.id, status: "Confirmada" }))}
                    >
                      Aceptar
                    </button>
                  )}
                  <button
                    type="button"
                    style={{ background: "#f1f5f9", color: "#64748b", padding: "0.35rem 0.75rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 600 }}
                    onClick={() => dispatch(updateAppointmentStatus({ id: apt.id, status: "Cancelada" }))}
                  >
                    Rechazar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={styles.leadsSection}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Tus Inmuebles Activos</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Propiedades en venta o renta gestionadas por tu cuenta
            </p>
          </div>
        </div>

        <table className={styles.leadsTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Propiedad</th>
              <th>Zona y Ciudad</th>
              <th>Precio</th>
              <th>Tour 360Â°</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.id}</strong></td>
                <td>{p.title}</td>
                <td>{p.zone}, {p.city}</td>
                <td>${p.price.toLocaleString()} {p.currency}</td>
                <td>
                  {p.has360 ? (
                    <span style={{ color: "#059669", fontWeight: 700 }}>Activo (Three.js)</span>
                  ) : (
                    <span style={{ color: "var(--text-muted)" }}>Sin Tour</span>
                  )}
                </td>
                <td>
                  <Link
                    to={`/property/${p.id}`}
                    style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.85rem" }}
                  >
                    Ver en Vivo â†’
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default SellerDashboard;
