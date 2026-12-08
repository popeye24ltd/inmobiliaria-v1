import React from "react";
import { Search, MapPin, Home, Eye, RotateCcw } from "lucide-react";
import styles from "./FilterBar.module.css";

export const FilterBar = ({ filter, onFilterChange, onReset }) => {
  return (
    <div className={styles.filterContainer}>
      <div className={styles.form}>
        <div className={styles.field}>
          <label>Búsqueda libre</label>
          <div className={styles.inputWrapper}>
            <Search size={18} color="#94a3b8" />
            <input
              type="text"
              placeholder="Buscar por nombre, zona o descripción..."
              value={filter.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label>Tipo de Inmueble</label>
          <div className={styles.inputWrapper}>
            <Home size={18} color="#94a3b8" />
            <select
              value={filter.type}
              onChange={(e) => onFilterChange({ type: e.target.value })}
            >
              <option value="Todos">Todos los tipos</option>
              <option value="Casa">Casa</option>
              <option value="Departamento">Departamento</option>
              <option value="Villa">Villa</option>
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label>Ciudad</label>
          <div className={styles.inputWrapper}>
            <MapPin size={18} color="#94a3b8" />
            <select
              value={filter.city}
              onChange={(e) => onFilterChange({ city: e.target.value })}
            >
              <option value="Todas">Todas las ciudades</option>
              <option value="Guadalajara">Guadalajara</option>
              <option value="Ciudad de México">Ciudad de México</option>
              <option value="Monterrey">Monterrey</option>
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label>Tour Virtual</label>
          <button
            type="button"
            className={`${styles.toggle360} ${filter.only360 ? styles.toggle360Active : ""}`}
            onClick={() => onFilterChange({ only360: !filter.only360 })}
          >
            <Eye size={18} />
            {filter.only360 ? "Solo con 360°" : "Cualquier inmueble"}
          </button>
        </div>

        <button type="button" className={styles.resetBtn} onClick={onReset}>
          <RotateCcw size={16} /> Limpiar
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
