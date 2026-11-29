import * as THREE from "three";
import { getMotionPreferences } from "../animations/reduced-motion.js";

/**
 * Lazy-loaded stylized 3D glossy tooth hero scene.
 * Crossfades in over the static SVG fallback and pauses when off-screen or tab-hidden.
 */
export function createToothScene(container, config) {
  const prefs = getMotionPreferences(config);
  const fallback = container.querySelector(".hero__fallback");

  if (!config?.animation?.enable3D || prefs.reducedMotion || prefs.liteMode) {
    return { setScrollProgress: () => {}, destroy: () => {} };
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch {
    return { setScrollProgress: () => {}, destroy: () => {} };
  }

  const width = container.clientWidth || 320;
  const height = container.clientHeight || 320;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.opacity = "0";
  renderer.domElement.style.transition = "opacity 0.5s ease";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 0.15, 6.2);

  const accentColor = new THREE.Color(config?.theme?.accent || "#7FE0CF");
  scene.add(new THREE.AmbientLight(0xffffff, 1.35));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(3.5, 5, 4);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(accentColor, 2.0);
  rimLight.position.set(-4, 2.5, -3);
  scene.add(rimLight);

  const toothGroup = new THREE.Group();
  scene.add(toothGroup);

  const toothMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });

  const points = [
    new THREE.Vector2(0.0, -0.95),
    new THREE.Vector2(0.42, -0.82),
    new THREE.Vector2(0.68, -0.45),
    new THREE.Vector2(0.86, 0.05),
    new THREE.Vector2(0.95, 0.58),
    new THREE.Vector2(0.84, 0.98),
    new THREE.Vector2(0.54, 1.16),
    new THREE.Vector2(0.18, 1.08),
    new THREE.Vector2(0.0, 1.04)
  ];
  const crownGeo = new THREE.LatheGeometry(points, 40);
  crownGeo.scale(1.06, 1.0, 0.86);
  const crownMesh = new THREE.Mesh(crownGeo, toothMat);
  crownMesh.position.y = 0.15;
  toothGroup.add(crownMesh);

  const rootGeo = new THREE.ConeGeometry(0.36, 1.15, 28);
  rootGeo.rotateX(Math.PI);
  const rootLeft = new THREE.Mesh(rootGeo, toothMat);
  rootLeft.position.set(-0.32, -0.85, 0);
  rootLeft.rotation.z = 0.14;
  toothGroup.add(rootLeft);

  const rootRight = new THREE.Mesh(rootGeo, toothMat);
  rootRight.position.set(0.32, -0.85, 0);
  rootRight.rotation.z = -0.14;
  toothGroup.add(rootRight);

  let pointerX = 0;
  let pointerY = 0;
  let scrollProgress = 0;
  let isVisible = true;
  let rafId = null;

  const isFinePointer = window.matchMedia?.("(pointer: fine)").matches;
  const onPointerMove = (e) => {
    if (!isFinePointer) return;
    pointerX = (e.clientX / window.innerWidth - 0.5) * 0.45;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 0.25;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const onResize = () => {
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 320;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.05 }
  );
  observer.observe(container);

  const clock = new THREE.Clock();
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (!isVisible || document.hidden) return;

    const t = clock.getElapsedTime();
    toothGroup.position.y = Math.sin(t * 1.3) * 0.1 - scrollProgress * 0.22;
    toothGroup.rotation.y = t * 0.28 + pointerX + scrollProgress * 1.1;
    toothGroup.rotation.x = pointerY * 0.5 + scrollProgress * 0.2;
    toothGroup.scale.setScalar(1 - scrollProgress * 0.12);

    renderer.render(scene, camera);
  };

  requestAnimationFrame(() => {
    if (fallback) fallback.style.display = "none";
    renderer.domElement.style.opacity = "1";
    animate();
  });

  return {
    setScrollProgress(val) {
      scrollProgress = Math.max(0, Math.min(1, Number(val) || 0));
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      crownGeo.dispose();
      rootGeo.dispose();
      toothMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
