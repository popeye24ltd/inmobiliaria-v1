import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Compass, Sparkles, Layers, Shield, ArrowRight, Eye } from "lucide-react";
import PropertyGrid from "../components/catalog/PropertyGrid";
import View3DViewerModal from "../components/catalog/View3DViewerModal";
import styles from "./Home.module.css";

export const Home = () => {
  const properties = useSelector((state) => state.properties.list);
  const featured = properties.filter((p) => p.featured);
  const [selected3DProp, setSelected3DProp] = useState(null);

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.tagline}>
            <Sparkles size={16} /> Tecnología Inmobiliaria de Próxima Generación
          </div>
          <h1 className={styles.heroTitle}>
            Descubre tu próximo hogar con <span>Recorridos 360°</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Camina habitación por habitación con fidelidad espacial mediante Three.js y WebGL. Explora acabados, medidas y detalles sin salir de casa.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/catalog" className={styles.primaryBtn}>
              Explorar Catálogo <ArrowRight size={18} />
            </Link>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setSelected3DProp("prop-102")}
            >
              <Eye size={18} /> Probar Demo 360°
            </button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Inmuebles Destacados</h2>
            <p className={styles.sectionSubtitle}>
              Selección exclusiva con recorridos virtuales inmersivos disponibles
            </p>
          </div>
          <Link to="/catalog" style={{ color: "var(--primary)", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.25rem" }}>
            Ver todas ({properties.length}) <ArrowRight size={16} />
          </Link>
        </div>

        <PropertyGrid
          properties={featured}
          onOpen3DModal={(id) => setSelected3DProp(id)}
        />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Ventajas de Nuestra Arquitectura 360°</h2>
            <p className={styles.sectionSubtitle}>
              Diseñado con ingeniería moderna para una experiencia fluida en cualquier dispositivo
            </p>
          </div>
        </div>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIconBox}>
              <Layers size={26} />
            </div>
            <h3>Grafo de Escenas (Scene Graph)</h3>
            <p>
              Conexión fluida entre habitaciones mediante nodos lógicos y hotspots de navegación que permiten saltar de la sala a la cocina con un clic.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIconBox}>
              <Sparkles size={26} />
            </div>
            <h3>Renderizado WebGL / Three.js</h3>
            <p>
              Aceleración por hardware GPU para un paneo a 60 FPS sin saturar memoria, con recolección de basura automática de geometrías y texturas.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIconBox}>
              <Shield size={26} />
            </div>
            <h3>Estado Global con Redux</h3>
            <p>
              Gestión centralizada del visor, historial de escenas visitadas, filtros dinámicos y persistencia de consultas.
            </p>
          </div>
        </div>
      </section>

      <View3DViewerModal
        propertyId={selected3DProp}
        isOpen={Boolean(selected3DProp)}
        onClose={() => setSelected3DProp(null)}
      />
    </main>
  );
};

export default Home;
