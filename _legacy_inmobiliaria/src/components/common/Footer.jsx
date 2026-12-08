import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.col}>
          <h4>InmoVision 360</h4>
          <p>
            Pioneros en experiencias inmobiliarias interactivas. Recorre casas, departamentos y desarrollos inmobiliarios en primera persona con tecnología Three.js y WebGL.
          </p>
        </div>

        <div className={styles.col}>
          <h4>Navegación</h4>
          <ul className={styles.links}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalog">Catálogo de Propiedades</Link></li>
            <li><Link to="/contact">Asesoría Inmobiliaria</Link></li>
            <li><Link to="/admin">Acceso Agentes</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Tecnología 360</h4>
          <ul className={styles.links}>
            <li>WebGL & Three.js</li>
            <li>Grafos de Escena</li>
            <li>Texturas Equirrectangulares</li>
            <li>Hotspots Interactivos</li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Contacto</h4>
          <p>info@inmovision360.com</p>
          <p>+52 (33) 4000-8800</p>
          <p>Av. Empresarios 135, Torre Titanium</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} InmoVision 360. Plataforma de Recorridos Virtuales. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
