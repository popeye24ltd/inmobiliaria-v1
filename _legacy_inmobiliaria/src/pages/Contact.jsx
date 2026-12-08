import React, { useState } from "react";
import { CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import styles from "./Contact.module.css";

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Ponte en Contacto</h1>
        <p className={styles.subtitle}>
          ¿Quieres agendar un recorrido 360° guiado o publicar una propiedad en nuestra plataforma?
        </p>
      </div>

      <div className={styles.card}>
        {submitted ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <CheckCircle2 size={48} color="#22c55e" style={{ margin: "0 auto 1rem" }} />
            <h2>¡Mensaje Recibido!</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
              Un especialista inmobiliario se comunicará contigo a la brevedad.
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Nombre Completo</label>
                <input type="text" className={styles.input} placeholder="Ej. Carlos Mendoza" required />
              </div>
              <div className={styles.field}>
                <label>Correo Electrónico</label>
                <input type="email" className={styles.input} placeholder="carlos@ejemplo.com" required />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label>Teléfono</label>
                <input type="tel" className={styles.input} placeholder="+52 33 1234 5678" required />
              </div>
              <div className={styles.field}>
                <label>Interés Principal</label>
                <select className={styles.input}>
                  <option>Comprar una propiedad</option>
                  <option>Rentar un inmueble</option>
                  <option>Publicar mi propiedad con Tour 360°</option>
                  <option>Alianza comercial</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label>Mensaje o Comentarios</label>
              <textarea rows={4} className={styles.input} placeholder="Escribe tus requerimientos aquí..."></textarea>
            </div>

            <button type="submit" className={styles.btnSubmit}>
              Enviar Mensaje
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
