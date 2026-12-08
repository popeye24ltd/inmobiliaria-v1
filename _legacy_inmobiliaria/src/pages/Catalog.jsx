import React, { useState } from "react";
import FilterBar from "../components/common/FilterBar";
import PropertyGrid from "../components/catalog/PropertyGrid";
import View3DViewerModal from "../components/catalog/View3DViewerModal";
import { usePropertyFilter } from "../hooks/usePropertyFilter";
import styles from "./Catalog.module.css";

export const Catalog = () => {
  const { filter, updateFilter, clearFilter, properties, totalCount } = usePropertyFilter();
  const [active3DPropId, setActive3DPropId] = useState(null);

  return (
    <div className={styles.catalogContainer}>
      <div className={styles.titleArea}>
        <h1 className={styles.title}>Catálogo de Inmuebles</h1>
        <p className={styles.subtitle}>
          Encuentra tu próximo hogar y explóralo en 360° antes de solicitar tu visita
        </p>
      </div>

      <FilterBar
        filter={filter}
        onFilterChange={updateFilter}
        onReset={clearFilter}
      />

      <div className={styles.resultsMeta}>
        <span>Mostrando <strong>{totalCount}</strong> propiedades</span>
      </div>

      <PropertyGrid
        properties={properties}
        onOpen3DModal={(id) => setActive3DPropId(id)}
      />

      <View3DViewerModal
        propertyId={active3DPropId}
        isOpen={Boolean(active3DPropId)}
        onClose={() => setActive3DPropId(null)}
      />
    </div>
  );
};

export default Catalog;
