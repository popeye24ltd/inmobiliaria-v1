import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Heart, Calendar, Clock, Eye, Sparkles, UserCheck } from "lucide-react";
import PropertyGrid from "../components/catalog/PropertyGrid";
import View3DViewerModal from "../components/catalog/View3DViewerModal";
import styles from "./ClientDashboard.module.css";

export const ClientDashboard = () => {
  const { currentUser, favorites, appointments } = useSelector((state) => state.auth);
  const properties = useSelector((state) => state.properties.list);
  const [activeTab, setActiveTab] = useState("favorites");
  const [active3DPropId, setActive3DPropId] = useState(null);

  const favoriteProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className={styles.container}>
      <div className={styles.profileBanner}>
        <div className={styles.userInfo}>
          <img src={currentUser?.avatar} alt={currentUser?.name} className={styles.avatarLarge} />
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800 }}>{currentUser?.name}</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              {currentUser?.email} • {currentUser?.phone}
            </p>
            <span className={styles.roleTag}>Cuenta de Comprador / Inquilino</span>
          </div>
        </div>

        <Link
          to="/catalog"
          style={{
            background: "var(--primary)",
            color: "white",
            padding: "0.75rem 1.5rem",
            borderRadius: "var(--radius-md)",
            fontWeight: 700
          }}
        >
          Explorar Más Inmuebles 360°
        </Link>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabBtn} ${activeTab === "favorites" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          <Heart size={18} />
          Propiedades Favoritas ({favoriteProperties.length})
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === "appointments" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("appointments")}
        >
          <Calendar size={18} />
          Mis Recorridos y Citas ({appointments.length})
        </button>
      </div>

      {activeTab === "favorites" && (
        <div>
          {favoriteProperties.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem", background: "white", borderRadius: "12px" }}>
              <h3>Aún no tienes propiedades guardadas</h3>
              <p style={{ color: "var(--text-muted)", margin: "0.5rem 0 1.5rem" }}>
                Navega por nuestro catálogo interactivo y pulsa en el corazón para guardar tus opciones predilectas.
              </p>
              <Link to="/catalog" style={{ color: "var(--primary)", fontWeight: 700 }}>
                Ir al Catálogo 360°
              </Link>
            </div>
          ) : (
            <PropertyGrid
              properties={favoriteProperties}
              onOpen3DModal={(id) => setActive3DPropId(id)}
            />
          )}
        </div>
      )}

      {activeTab === "appointments" && (
        <div className={styles.appointmentsList}>
          {appointments.map((apt) => (
            <div key={apt.id} className={styles.appointmentCard}>
              <div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                  {apt.propertyTitle}
                </h3>
                <div style={{ display: "flex", gap: "1.5rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <Calendar size={16} color="var(--primary)" /> {apt.date}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <Clock size={16} color="var(--primary)" /> {apt.time} hrs
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <Sparkles size={16} color="#06b6d4" /> {apt.type}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span className={styles.statusBadge}>{apt.status}</span>
                <Link
                  to={`/property/${apt.propertyId}`}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "#f8fafc",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "0.85rem"
                  }}
                >
                  Ver Inmueble
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <View3DViewerModal
        propertyId={active3DPropId}
        isOpen={Boolean(active3DPropId)}
        onClose={() => setActive3DPropId(null)}
      />
    </div>
  );
};

export default ClientDashboard;
