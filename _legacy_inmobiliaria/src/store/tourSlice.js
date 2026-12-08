import { createSlice } from "@reduxjs/toolkit";

const tourSlice = createSlice({
  name: "tour360",
  initialState: {
    currentPropertyId: null,
    tourConfig: null,
    currentSceneId: null,
    isLoading: false,
    error: null,
    isModalOpen: false,
    selectedHotspotInfo: null,
    pitch: 0,
    yaw: 0,
    fov: 75
  },
  reducers: {
    startTour: (state, action) => {
      const { propertyId, tourConfig } = action.payload;
      state.currentPropertyId = propertyId;
      state.tourConfig = tourConfig;
      state.currentSceneId = tourConfig?.initialScene || Object.keys(tourConfig?.scenes || {})[0];
      state.isLoading = false;
      state.error = null;
      state.selectedHotspotInfo = null;
    },
    setScene: (state, action) => {
      state.currentSceneId = action.payload;
      state.selectedHotspotInfo = null;
    },
    setCameraOrientation: (state, action) => {
      const { pitch, yaw, fov } = action.payload;
      if (pitch !== undefined) state.pitch = pitch;
      if (yaw !== undefined) state.yaw = yaw;
      if (fov !== undefined) state.fov = fov;
    },
    setTourLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setTourError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    openTourModal: (state, action) => {
      state.isModalOpen = true;
      if (action.payload) {
        state.currentPropertyId = action.payload;
      }
    },
    closeTourModal: (state) => {
      state.isModalOpen = false;
      state.selectedHotspotInfo = null;
    },
    setHotspotInfo: (state, action) => {
      state.selectedHotspotInfo = action.payload;
    },
    clearHotspotInfo: (state) => {
      state.selectedHotspotInfo = null;
    }
  }
});

export const {
  startTour,
  setScene,
  setCameraOrientation,
  setTourLoading,
  setTourError,
  openTourModal,
  closeTourModal,
  setHotspotInfo,
  clearHotspotInfo
} = tourSlice.actions;

export default tourSlice.reducer;
