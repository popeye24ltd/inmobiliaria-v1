import React from "react";
import { Maximize2, RotateCcw } from "lucide-react";
import styles from "./TourControls.module.css";

export const TourControls = ({ scenes, currentSceneId, onSelectScene, onFullscreen }) => {
  return (
    <div className={styles.controlsBar}>
      <div className={styles.sceneSelector}>
        {scenes &&
          Object.entries(scenes).map(([key, scene]) => (
            <button
              key={key}
              type="button"
              className={`${styles.sceneTab} ${currentSceneId === key ? styles.sceneTabActive : ""}`}
              onClick={() => onSelectScene(key)}
            >
              {scene.title}
            </button>
          ))}
      </div>

      <div className={styles.actionButtons}>
        {onFullscreen && (
          <button
            type="button"
            className={styles.btnControl}
            title="Pantalla Completa"
            onClick={onFullscreen}
          >
            <Maximize2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TourControls;
