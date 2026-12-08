import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { PlusCircle, ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";
import { addProperty } from "../store/propertySlice";
import styles from "./PublishProperty.module.css";

export const PublishProperty = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "Casa",
    price: "",
    currency: "USD",
    city: "Guadalajara",
    zone: "",
    bedrooms: "3",
    bathrooms: "2.5",
    area: "200",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    has360: true,
    tourId: "prop-102",
    description: "",
    featured: true
  });

  const [published, setPublished] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProp = {
      ...formData,
      id: "prop-" + Date.now().toString().slice(-4),
      price: Number(formData.price) || 250000,
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      area: Number(formData.area)
    };

    dispatch(addProperty(newProp));
    setPublished(true);
    setTimeout(() => {
      navigate("/seller/dashboard");
    }, 2000);
  };

  return (
    <div className={styles.container}>
      <Link to="/seller/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--text-muted)", marginBottom: "1.5rem", fontWeight: 600 }}>
        <ArrowLeft size={16} /> Regresar a Mi Panel
      </Link>

      <div className={styles.card}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800 }}>Publicar Nuevo Inmueble</h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.25rem" }}>
          Ingresa los detalles tÃ©cnicos para incluir la propiedad en el catÃ¡logo con recorrido 360Â°
        </p>

        {published ? (
          <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
            <CheckCircle2 size={56} color="#22c55e" style={{ margin: "0 auto 1rem" }} />
            <h2>Â¡Propiedad Publicada con Ã‰xito!</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
              Redirigiendo a tu panel de control de vendedor...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.formGrid}>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label>TÃ­tulo de la PublicaciÃ³n</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Ej. Casa de Lujo con Alberca y Doble Altura"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>Tipo de Inmueble</label>
              <select
                className={styles.input}
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Casa">Casa</option>
                <option value="Departamento">Departamento</option>
                <option value="Villa">Villa</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Precio ({formData.currency})</label>
              <input
                type="number"
                className={styles.input}
                placeholder="Ej. 350000"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>Ciudad</label>
              <select
                className={styles.input}
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              >
                <option value="Guadalajara">Guadalajara</option>
                <option value="Ciudad de MÃ©xico">Ciudad de MÃ©xico</option>
                <option value="Monterrey">Monterrey</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Colonia / Zona</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Ej. Providencia / Polanco"
                required
                value={formData.zone}
                onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>RecÃ¡maras</label>
              <input
                type="number"
                className={styles.input}
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>BaÃ±os</label>
              <input
                type="number"
                step="0.5"
                className={styles.input}
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>Metros Cuadrados (mÂ²)</label>
              <input
                type="number"
                className={styles.input}
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>URL de Foto de Portada</label>
              <input
                type="url"
                className={styles.input}
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label>DescripciÃ³n y Acabados</label>
              <textarea
                className={styles.input}
                rows={3}
                placeholder="Describe la distribuciÃ³n, amenidades y acabados..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className={styles.fullWidth} style={{ background: "#eff6ff", padding: "1rem", borderRadius: "8px", border: "1px solid #bfdbfe" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Sparkles size={18} color="var(--primary)" />
                <strong>IntegraciÃ³n con Recorrido Three.js 360Â° Activo</strong>
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                Este inmueble se vincularÃ¡ automÃ¡ticamente con el motor interactivo WebGL (Grafo de Escenas de Sala, Cocina y Terraza).
              </p>
            </div>

            <div className={styles.fullWidth}>
              <button type="submit" className={styles.btnPublish}>
                <PlusCircle size={18} /> Publicar Inmueble en la Plataforma
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PublishProperty;
