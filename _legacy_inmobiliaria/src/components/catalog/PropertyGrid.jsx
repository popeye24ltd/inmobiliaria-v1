import React from "react";
import PropertyCard from "./PropertyCard";
import styles from "./PropertyGrid.module.css";

export const PropertyGrid = ({ properties, onOpen3DModal }) => {
  if (!properties || properties.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3>No encontramos inmuebles con los filtros seleccionados</h3>
        <p>Intenta ajustar tus criterios de búsqueda o limpiar los filtros.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onOpen3DModal={onOpen3DModal}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;
