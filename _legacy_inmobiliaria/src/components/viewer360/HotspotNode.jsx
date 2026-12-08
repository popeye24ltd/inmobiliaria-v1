import React from "react";
import { Compass, Info } from "lucide-react";
import styles from "./HotspotNode.module.css";

export const HotspotNode = ({ hotspot, onClick }) => {
  const isScene = hotspot.type === "scene";

  return (
    <button
      type="button"
      className={`${styles.hotspotBadge} ${isScene ? styles.sceneType : styles.infoType}`}
      onClick={() => onClick(hotspot)}
    >
      {isScene ? <Compass size={16} color="#06b6d4" /> : <Info size={16} color="#f59e0b" />}
      <span>{hotspot.text}</span>
    </button>
  );
};

export default HotspotNode;
