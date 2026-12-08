import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadTourConfig } from "../services/tourService";
import {
  startTour,
  setScene,
  setTourLoading,
  setTourError,
  setHotspotInfo,
  clearHotspotInfo
} from "../store/tourSlice";

export const use360Viewer = (propertyId) => {
  const dispatch = useDispatch();
  const {
    tourConfig,
    currentSceneId,
    isLoading,
    error,
    selectedHotspotInfo
  } = useSelector((state) => state.tour360);

  useEffect(() => {
    if (!propertyId) return;

    let isMounted = true;
    dispatch(setTourLoading(true));

    loadTourConfig(propertyId)
      .then((config) => {
        if (isMounted) {
          dispatch(startTour({ propertyId, tourConfig: config }));
        }
      })
      .catch((err) => {
        if (isMounted) {
          dispatch(setTourError(err.message || "Error al cargar el tour"));
        }
      });

    return () => {
      isMounted = false;
    };
  }, [propertyId, dispatch]);

  const changeScene = useCallback((sceneId) => {
    dispatch(setScene(sceneId));
  }, [dispatch]);

  const selectHotspot = useCallback((hotspot) => {
    dispatch(setHotspotInfo(hotspot));
  }, [dispatch]);

  const closeHotspotPopup = useCallback(() => {
    dispatch(clearHotspotInfo());
  }, [dispatch]);

  const currentScene = tourConfig?.scenes?.[currentSceneId] || null;

  return {
    tourConfig,
    currentScene,
    currentSceneId,
    isLoading,
    error,
    selectedHotspotInfo,
    changeScene,
    selectHotspot,
    closeHotspotPopup
  };
};
