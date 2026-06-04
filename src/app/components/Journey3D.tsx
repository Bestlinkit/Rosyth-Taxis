"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Journey3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.015);

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 25);
    camera.lookAt(0, 0, 0);

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // Soft yellow glow light for car area
    const yellowGlow = new THREE.PointLight(0xf5c542, 2, 20);
    yellowGlow.position.set(0, 2, 0);
    scene.add(yellowGlow);

    // --- Build Low-Poly 3D Taxi Car ---
    const carGroup = new THREE.Group();

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf5c542, // Taxi Yellow
      roughness: 0.2,
      metalness: 0.1,
    });
    const blackMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.5,
    });
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.8,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
    const signMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });

    // 1. Lower Body
    const lowerBodyGeo = new THREE.BoxGeometry(6, 1.2, 2.6);
    const lowerBody = new THREE.Mesh(lowerBodyGeo, bodyMat);
    lowerBody.position.y = 0.8;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    carGroup.add(lowerBody);

    // 2. Cabin / Top
    const cabinGeo = new THREE.BoxGeometry(3.6, 1, 2.4);
    const cabin = new THREE.Mesh(cabinGeo, bodyMat);
    cabin.position.set(-0.2, 1.9, 0);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // 3. Windows (Front, Back, Sides)
    const frontWindowGeo = new THREE.BoxGeometry(0.1, 0.8, 2.2);
    const frontWindow = new THREE.Mesh(frontWindowGeo, glassMat);
    frontWindow.position.set(1.61, 1.9, 0);
    frontWindow.rotation.z = -0.2;
    carGroup.add(frontWindow);

    const backWindow = new THREE.Mesh(frontWindowGeo, glassMat);
    backWindow.position.set(-2.01, 1.9, 0);
    backWindow.rotation.z = 0.2;
    carGroup.add(backWindow);

    const sideWindowGeo = new THREE.BoxGeometry(3.4, 0.7, 0.1);
    const leftWindow = new THREE.Mesh(sideWindowGeo, glassMat);
    leftWindow.position.set(-0.2, 1.9, 1.21);
    carGroup.add(leftWindow);

    const rightWindow = new THREE.Mesh(sideWindowGeo, glassMat);
    rightWindow.position.set(-0.2, 1.9, -1.21);
    carGroup.add(rightWindow);

    // 4. Wheels (Front-Left, Front-Right, Rear-Left, Rear-Right)
    const wheelGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.5, 12);
    wheelGeo.rotateX(Math.PI / 2);

    const wheelFL = new THREE.Mesh(wheelGeo, wheelMat);
    wheelFL.position.set(1.8, 0.55, 1.35);
    wheelFL.castShadow = true;
    carGroup.add(wheelFL);

    const wheelFR = new THREE.Mesh(wheelGeo, wheelMat);
    wheelFR.position.set(1.8, 0.55, -1.35);
    wheelFR.castShadow = true;
    carGroup.add(wheelFR);

    const wheelRL = new THREE.Mesh(wheelGeo, wheelMat);
    wheelRL.position.set(-1.8, 0.55, 1.35);
    wheelRL.castShadow = true;
    carGroup.add(wheelRL);

    const wheelRR = new THREE.Mesh(wheelGeo, wheelMat);
    wheelRR.position.set(-1.8, 0.55, -1.35);
    wheelRR.castShadow = true;
    carGroup.add(wheelRR);

    // 5. Headlights
    const headlightGeo = new THREE.BoxGeometry(0.2, 0.3, 0.4);
    const headlightL = new THREE.Mesh(headlightGeo, lightMat);
    headlightL.position.set(3.01, 0.9, 0.9);
    carGroup.add(headlightL);

    const headlightR = new THREE.Mesh(headlightGeo, lightMat);
    headlightR.position.set(3.01, 0.9, -0.9);
    carGroup.add(headlightR);

    // Headlight SpotLights (Cast beams forward)
    const spotLightL = new THREE.SpotLight(0xfffae6, 8, 30, Math.PI / 6, 0.5, 1);
    spotLightL.position.set(3.1, 0.9, 0.9);
    const targetL = new THREE.Object3D();
    targetL.position.set(10, 0.9, 0.9);
    carGroup.add(targetL);
    spotLightL.target = targetL;
    carGroup.add(spotLightL);

    const spotLightR = new THREE.SpotLight(0xfffae6, 8, 30, Math.PI / 6, 0.5, 1);
    spotLightR.position.set(3.1, 0.9, -0.9);
    const targetR = new THREE.Object3D();
    targetR.position.set(10, 0.9, -0.9);
    carGroup.add(targetR);
    spotLightR.target = targetR;
    carGroup.add(spotLightR);

    // 6. Tail Lights
    const tailLightL = new THREE.Mesh(headlightGeo, tailLightMat);
    tailLightL.position.set(-3.01, 0.9, 0.9);
    carGroup.add(tailLightL);

    const tailLightR = new THREE.Mesh(headlightGeo, tailLightMat);
    tailLightR.position.set(-3.01, 0.9, -0.9);
    carGroup.add(tailLightR);

    // 7. TAXI roof sign
    const signGroup = new THREE.Group();
    const signBaseGeo = new THREE.BoxGeometry(0.8, 0.3, 1.2);
    const signBase = new THREE.Mesh(signBaseGeo, signMat);
    signBase.position.y = 2.5;
    signGroup.add(signBase);

    const signCapGeo = new THREE.BoxGeometry(0.6, 0.25, 1);
    const signCap = new THREE.Mesh(signCapGeo, blackMat);
    signCap.position.y = 2.75;
    signGroup.add(signCap);
    carGroup.add(signGroup);

    scene.add(carGroup);

    // Adjust initial car scale
    carGroup.scale.set(1.2, 1.2, 1.2);

    // --- Ground Grid (Fades into darkness) ---
    const gridHelper = new THREE.GridHelper(200, 100, 0x333333, 0x111111);
    gridHelper.position.y = 0;
    scene.add(gridHelper);

    // --- Animation & Scroll Logic ---
    let scrollPercent = 0;
    let targetX = 5;
    let targetY = 0;
    let targetZ = 0;
    let targetRotY = -Math.PI / 4;
    let targetRotX = 0;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      scrollPercent = window.scrollY / scrollHeight;

      // Desktop layout positions car on the right
      // Mobile hides/scales car to avoid obstructing content
      const isMobile = window.innerWidth < 1024;
      if (isMobile) {
        carGroup.scale.set(0.6, 0.6, 0.6);
        // Scroll phases on mobile (less dramatic side sweeps)
        targetX = 0;
        targetY = -1.5;
        targetZ = -10 + scrollPercent * 5;
        targetRotY = scrollPercent * Math.PI * 2;
      } else {
        carGroup.scale.set(1.3, 1.3, 1.3);
        
        // Define coordinate transformations along sections
        if (scrollPercent < 0.25) {
          // Phase 1: Hero (Right side, angled slightly)
          const p = scrollPercent / 0.25;
          targetX = 6;
          targetY = 0.5;
          targetZ = 5;
          targetRotY = -Math.PI / 3 + p * 0.5;
          targetRotX = 0.1;
        } else if (scrollPercent < 0.5) {
          // Phase 2: About / Services (Moves center-left, profiles)
          const p = (scrollPercent - 0.25) / 0.25;
          targetX = 6 - p * 3; // Shift towards center
          targetY = 0.2;
          targetZ = 2 - p * 3;
          targetRotY = -Math.PI / 6 - p * 0.8;
          targetRotX = 0;
        } else if (scrollPercent < 0.75) {
          // Phase 3: Booking (Pivots, shows tail lights or rear angle)
          const p = (scrollPercent - 0.5) / 0.25;
          targetX = 3 + p * 4; // Shift back right
          targetY = 0.5;
          targetZ = -1 + p * 4;
          targetRotY = -Math.PI * 0.8 + p * 1.2;
          targetRotX = -0.05;
        } else {
          // Phase 4: Final sections (Zooms into center or exits screen)
          const p = (scrollPercent - 0.75) / 0.25;
          targetX = 7 + p * 8; // Drive away
          targetY = 0.5;
          targetZ = 3 - p * 4;
          targetRotY = -Math.PI * 0.2;
          targetRotX = 0;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial position

    // --- Resize handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      handleScroll();
    };
    window.addEventListener("resize", handleResize);

    // --- Animation Loop ---
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth interpolation (lerp)
      carGroup.position.x += (targetX - carGroup.position.x) * 0.08;
      carGroup.position.y += (targetY - carGroup.position.y) * 0.08;
      carGroup.position.z += (targetZ - carGroup.position.z) * 0.08;

      carGroup.rotation.y += (targetRotY - carGroup.rotation.y) * 0.08;
      carGroup.rotation.x += (targetRotX - carGroup.rotation.x) * 0.08;

      // Wheel rotation mapping
      const spinSpeed = scrollPercent > 0 ? 0.2 : 0;
      wheelFL.rotation.x += spinSpeed;
      wheelFR.rotation.x += spinSpeed;
      wheelRL.rotation.x += spinSpeed;
      wheelRR.rotation.x += spinSpeed;

      renderer.render(scene, camera);
    };
    animate();

    // --- Cleanup ---
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.clear();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 bg-transparent"
      id="three-js-journey"
    />
  );
}
