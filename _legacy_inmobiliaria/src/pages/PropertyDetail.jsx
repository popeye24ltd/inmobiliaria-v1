import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  ArrowLeft,
  MapPin,
  Sparkles,
  BedDouble,
  Bath,
  Maximize,
  CheckCircle2,
  Calendar,
  Clock,
  Heart
} from "lucide-react";
import PanoramaCanvas from "../components/viewer360/PanoramaCanvas";
import TourControls from "../components/viewer360/TourControls";
import { use360Viewer } from "../hooks/use360Viewer";
import { addAppointment, toggleFavorite } from "../store/authSlice";
import styles from "./PropertyDetail.module.css";

export const PropertyDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.properties.list);
  const { currentUser, favorites } = useSelector((state) => state.auth);

  const property = properties.find((p) => p.id === id) || properties[0];
  const isFavorite = favorites.includes(property.id);

  const {
    tourConfig,
    currentScene,
    currentSceneId,
    selectedHotspotInfo,
    changeScene,
    selectHotspot,
    closeHotspotPopup
  } = use360Viewer(property.tourId || "prop-102");

  const [date, setDate] = useState("2026-09-10");
  const [time, setTime] = useState("11:00");
  const [type, setType] = useState("Recorrido Virtual 360° Guiado");
  const [formSent, setFormSent] = useState(false);

  const handleBookAppointment = (e) => {
    e.preventDefault();
    dispatch(
      addAppointment({
        propertyId: property.id,
        propertyTitle: property.title,
        clientName: currentUser?.name || "Cliente Interesado",
        clientEmail: currentUser?.email || "cliente@ejemplo.com",
        clientPhone: currentUser?.phone || "+52 33 0000 0000",
        date,
        time,
        type
      })
    );
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <div className={styles.container}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/catalog" className={styles.backLink}>
          <ArrowLeft size={18} /> Volver al catálogo
        </Link>

        {currentUser?.role === "client" && (
          <button
            type="button"
            onClick={() => dispatch(toggleFavorite(property.id))}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.5rem 1rem",
              borderRadius: "9999px",
              background: isFavorite ? "#fef2f2" : "#f8fafc",
              border: isFavorite ? "1px solid #fecaca" : "1px solid var(--border-color)",
              color: isFavorite ? "#ef4444" : "var(--text-muted)",
              fontWeight: 700,
              fontSize: "0.85rem",
              cursor: "pointer"
            }}
          >
            <Heart size={16} fill={isFavorite ? "#ef4444" : "none"} />
            {isFavorite ? "En tus Favoritos" : "Guardar en Favoritos"}
          </button>
        )}
      </div>

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{property.title}</h1>
          <p className={styles.location}>
            <MapPin size={18} color="var(--primary)" /> {property.zone}, {property.city}
          </p>
        </div>
        <div className={styles.price}>
          ${property.price.toLocaleString()} {property.currency}
        </div>
      </div>

      {property.has360 && (
        <section className={styles.viewerSection}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <Sparkles size={20} color="#2563eb" />
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Recorrido Virtual 360° Interactivo (Three.js)</h2>
          </div>

          <div className={styles.viewerWrapper}>
            <PanoramaCanvas
              sceneData={currentScene}
              onSceneTransition={changeScene}
              onHotspotClick={selectHotspot}
              activeHotspotInfo={selectedHotspotInfo}
              onCloseInfo={closeHotspotPopup}
            />
          </div>

          <TourControls
            scenes={tourConfig?.scenes}
            currentSceneId={currentSceneId}
            onSelectScene={changeScene}
          />
        </section>
      )}

      <div className={styles.detailsGrid}>
        <div className={styles.mainInfo}>
          <h2>Descripción General</h2>
          <p className={styles.description}>{property.description}</p>

          <div className={styles.featuresList}>
            <div className={styles.featureBox}>
              <strong>{property.bedrooms}</strong>
              <span>Recámaras</span>
            </div>
            <div className={styles.featureBox}>
              <strong>{property.bathrooms}</strong>
              <span>Baños completos</span>
            </div>
            <div className={styles.featureBox}>
              <strong>{property.area} m²</strong>
              <span>Área habitable</span>
            </div>
          </div>
        </div>

        <aside className={styles.sidebarCard}>
          <h3>Agendar Recorrido con el Agente</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Como <strong>{currentUser?.name}</strong> ({currentUser?.role === "client" ? "Cliente" : "Vendedor"}), programa una sesión virtual o presencial.
          </p>

          {formSent ? (
            <div style={{ padding: "1.25rem", background: "#f0fdf4", color: "#166534", borderRadius: "8px", display: "flex", alignItems: "center", gap: "0.5rem", border: "1px solid #bbf7d0" }}>
              <CheckCircle2 size={24} />
              <div>
                <strong>¡Cita Agendada!</strong>
                <p style={{ fontSize: "0.85rem", marginTop: "0.2rem" }}>
                  Aparece reflejada en tu panel de cliente y en el panel del vendedor.
                </p>
              </div>
            </div>
          ) : (
            <form className={styles.contactForm} onSubmit={handleBookAppointment}>
              <div>
                <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                  Tipo de Visita
                </label>
                <select
                  className={styles.formInput}
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Recorrido Virtual 360° Guiado</option>
                  <option>Visita Presencial con Agente</option>
                  <option>Asesoría Financiera Hipotecaria</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                  Fecha Deseada
                </label>
                <input
                  type="date"
                  className={styles.formInput}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                  Hora
                </label>
                <input
                  type="time"
                  className={styles.formInput}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                Confirmar y Notificar al Vendedor
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetail;
