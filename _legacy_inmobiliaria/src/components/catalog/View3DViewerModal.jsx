import React from "react";
import { X, Box } from "lucide-react";
import PanoramaCanvas from "../viewer360/PanoramaCanvas";
import TourControls from "../viewer360/TourControls";
import { use360Viewer } from "../../hooks/use360Viewer";
import styles from "./View3DViewerModal.module.css";

export const View3DViewerModal = ({ propertyId, isOpen, onClose }) => {
  const {
    tourConfig,
    currentScene,
    currentSceneId,
    selectedHotspotInfo,
    changeScene,
    selectHotspot,
    closeHotspotPopup
  } = use360Viewer(isOpen ? propertyId : null);

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalWindow} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <Box size={20} color="#38bdf8" />
            <span>{tourConfig?.title || "Recorrido Virtual 360° en Vivo"}</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className={styles.viewerBody}>
          <PanoramaCanvas
            sceneData={currentScene}
            onSceneTransition={changeScene}
            onHotspotClick={selectHotspot}
            activeHotspotInfo={selectedHotspotInfo}
            onCloseInfo={closeHotspotPopup}
          />
        </div>

        <div className={styles.footerControls}>
          <TourControls
            scenes={tourConfig?.scenes}
            currentSceneId={currentSceneId}
            onSelectScene={changeScene}
          />
        </div>
      </div>
    </div>
  );
};

export default View3DViewerModal;
