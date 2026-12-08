import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { Info, X } from "lucide-react";
import styles from "./PanoramaCanvas.module.css";

export const PanoramaCanvas = ({
  sceneData,
  onSceneTransition,
  onHotspotClick,
  activeHotspotInfo,
  onCloseInfo
}) => {
  const containerRef = useRef(null);
  const [loadingTexture, setLoadingTexture] = useState(false);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    if (!containerRef.current || !sceneData) return;

    const container = containerRef.current;
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Three.js Core
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1100);
    camera.target = new THREE.Vector3(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Esfera 360 Invertida
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1); // Mirar hacia el interior

    // Generador de textura por defecto o textura equirrectangular
    const createPlaceholderTexture = (title) => {
      const canvas = document.createElement("canvas");
      canvas.width = 2048;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");

      // Gradiente suave ambiental de habitación moderna
      const gradient = ctx.createLinearGradient(0, 0, 0, 1024);
      gradient.addColorStop(0, "#0f172a");
      gradient.addColorStop(0.5, "#1e293b");
      gradient.addColorStop(1, "#334155");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 2048, 1024);

      // Cuadrícula arquitectónica elegante
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      for (let x = 0; x < 2048; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 1024);
        ctx.stroke();
      }
      for (let y = 0; y < 1024; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(2048, y);
        ctx.stroke();
      }

      // Información central
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 64px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`ENTORNO 360° VIRTUAL: ${title.toUpperCase()}`, 1024, 480);

      ctx.fillStyle = "#38bdf8";
      ctx.font = "32px sans-serif";
      ctx.fillText("Arrastra para girar 360° | Haz clic en los orbes para interactuar", 1024, 540);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const material = new THREE.MeshBasicMaterial({
      map: createPlaceholderTexture(sceneData.title || "Vista 360")
    });
    const sphereMesh = new THREE.Mesh(geometry, material);
    scene.add(sphereMesh);

    // Cargar textura real si existe la URL
    if (sceneData.panoramaUrl) {
      setLoadingTexture(true);
      const loader = new THREE.TextureLoader();
      loader.load(
        sceneData.panoramaUrl,
        (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          material.map = loadedTex;
          material.needsUpdate = true;
          setLoadingTexture(false);
        },
        undefined,
        () => {
          // Si no encuentra la imagen física local, el placeholder arquitectónico se mantiene intacto
          setLoadingTexture(false);
        }
      );
    }

    // Grupo para Hotspots
    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);

    // Crear Hotspots visuales 3D
    const hotspotMeshes = [];
    if (sceneData.hotspots && Array.isArray(sceneData.hotspots)) {
      sceneData.hotspots.forEach((spot, idx) => {
        const phi = THREE.MathUtils.degToRad(90 - spot.pitch);
        const theta = THREE.MathUtils.degToRad(spot.yaw);

        const radius = 450;
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);

        // Crear orbe pulsante interactivo
        const spotGeo = new THREE.SphereGeometry(14, 16, 16);
        const spotColor = spot.type === "scene" ? 0x06b6d4 : 0xf59e0b;
        const spotMat = new THREE.MeshBasicMaterial({
          color: spotColor,
          wireframe: false
        });
        const spotMesh = new THREE.Mesh(spotGeo, spotMat);
        spotMesh.position.set(x, y, z);
        spotMesh.userData = spot;

        // Anillo de pulso exterior
        const ringGeo = new THREE.RingGeometry(18, 24, 24);
        const ringMat = new THREE.MeshBasicMaterial({
          color: spotColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.lookAt(0, 0, 0);
        spotMesh.add(ringMesh);

        hotspotGroup.add(spotMesh);
        hotspotMeshes.push(spotMesh);
      });
    }

    // Variables de Navegación de Cámara (Pitch & Yaw)
    let isUserInteracting = false;
    let onPointerDownPointerX = 0;
    let onPointerDownPointerY = 0;
    let lon = 0;
    let onPointerDownLon = 0;
    let lat = 0;
    let onPointerDownLat = 0;
    let phi = 0;
    let theta = 0;

    // Raycaster para Hotspots
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerDown = (event) => {
      if (event.isPrimary === false) return;
      isUserInteracting = true;
      onPointerDownPointerX = event.clientX;
      onPointerDownPointerY = event.clientY;
      onPointerDownLon = lon;
      onPointerDownLat = lat;
      document.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerup", onPointerUp);
    };

    const onPointerMove = (event) => {
      if (event.isPrimary === false) return;
      lon = (onPointerDownPointerX - event.clientX) * 0.15 + onPointerDownLon;
      lat = (event.clientY - onPointerDownPointerY) * 0.15 + onPointerDownLat;
    };

    const onPointerUp = (event) => {
      if (event.isPrimary === false) return;
      isUserInteracting = false;
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
    };

    const onWheel = (event) => {
      const distance = camera.fov + event.deltaY * 0.05;
      camera.fov = THREE.MathUtils.clamp(distance, 30, 95);
      camera.updateProjectionMatrix();
    };

    const onClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshes, false);

      if (intersects.length > 0) {
        const clickedSpot = intersects[0].object.userData;
        if (clickedSpot.type === "scene" && clickedSpot.targetScene) {
          if (onSceneTransition) onSceneTransition(clickedSpot.targetScene);
        } else if (clickedSpot.type === "info") {
          if (onHotspotClick) onHotspotClick(clickedSpot);
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("wheel", onWheel);
    domEl.addEventListener("click", onClick);

    const onResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    // Animación y Render Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Efecto pulsante en los hotspots
      hotspotMeshes.forEach((mesh) => {
        const scale = 1 + Math.sin(elapsedTime * 4) * 0.12;
        mesh.scale.set(scale, scale, scale);
      });

      // Suavizado de cámara
      lat = Math.max(-85, Math.min(85, lat));
      phi = THREE.MathUtils.degToRad(90 - lat);
      theta = THREE.MathUtils.degToRad(lon);

      camera.target.x = 500 * Math.sin(phi) * Math.cos(theta);
      camera.target.y = 500 * Math.cos(phi);
      camera.target.z = 500 * Math.sin(phi) * Math.sin(theta);
      camera.lookAt(camera.target);

      renderer.render(scene, camera);
    };
    animate();

    // Limpieza al desmontar o cambiar de escena para prevenir fugas de memoria WebGL
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("wheel", onWheel);
      domEl.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);

      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, [sceneData, onSceneTransition, onHotspotClick]);

  return (
    <div className={styles.canvasContainer} ref={containerRef}>
      <div className={styles.overlayInfo}>
        <span className={styles.dotLive}></span>
        <strong>{sceneData?.title || "Recorrido Virtual 360°"}</strong>
      </div>

      {loadingTexture && (
        <div className={styles.loaderOverlay}>
          <div className={styles.spinner}></div>
          <p>Cargando panorama 360°...</p>
        </div>
      )}

      {activeHotspotInfo && (
        <div className={styles.infoModal}>
          <Info size={24} color="#38bdf8" />
          <div>
            <strong>Detalle de la Propiedad</strong>
            <p>{activeHotspotInfo.text}</p>
          </div>
          <button className={styles.closeInfoBtn} onClick={onCloseInfo}>
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default PanoramaCanvas;
