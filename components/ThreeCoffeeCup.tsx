"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Defining the scroll sections and their layout specifications
interface ScrollKeyframe {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: number;
  color: THREE.Color;
  metalness?: number;
  roughness?: number;
}

export default function ThreeCoffeeCup() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef({ y: 0, targetY: 0 });
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const handleResizeCheck = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResizeCheck();
    window.addEventListener("resize", handleResizeCheck);
    return () => window.removeEventListener("resize", handleResizeCheck);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Create Scene
    const scene = new THREE.Scene();

    // Create Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 5.5);

    // Create Renderer with transparency and antialiasing
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Dynamic, premium studio lighting scheme (Luxury Gold Theme)
    const ambientLight = new THREE.AmbientLight(0xfff7f0, 1.2);
    scene.add(ambientLight);

    // Luxurious Amber-Gold Key Light
    const keyLight = new THREE.DirectionalLight(0xffcc88, 3.5);
    keyLight.position.set(5, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Soft rim highlight light (Golden Amber / Warm Bronze)
    const rimLight = new THREE.DirectionalLight(0xffa144, 2.0);
    rimLight.position.set(-6, -2, 3);
    scene.add(rimLight);

    // Overhead high-intensity studio sheen light for liquid reflections
    const topLight = new THREE.DirectionalLight(0xffffff, 2.5);
    topLight.position.set(0, 8, 2);
    scene.add(topLight);

    // Create the Main Cup Group
    const cupGroup = new THREE.Group();
    scene.add(cupGroup);

    // High-fidelity Latte Art Procedural Texture
    const createLatteArtTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      // Draw rich espresso dark brown base crema
      ctx.fillStyle = "#1e0b02";
      ctx.fillRect(0, 0, 512, 512);

      // Draw rich organic concentric crema rings (ripples from the pour)
      const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 240);
      grad.addColorStop(0, "#1c0901");
      grad.addColorStop(0.3, "#2a1205");
      grad.addColorStop(0.5, "#4d230d");
      grad.addColorStop(0.7, "#6e3714");
      grad.addColorStop(0.85, "#8a4f21");
      grad.addColorStop(1.0, "#2c1103");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Draw lighter outer froth ring (microfoam boundary)
      ctx.strokeStyle = "rgba(184, 134, 11, 0.4)";
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(256, 256, 220, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(245, 230, 210, 0.2)";
      ctx.lineWidth = 25;
      ctx.beginPath();
      ctx.arc(256, 256, 170, 0, Math.PI * 2);
      ctx.stroke();

      // Draw a highly realistic & elegant Latte Art Heart
      // Shadow to give it a thick foam-like appearance sitting on the espresso
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 4;

      // Foam main body (velvety beige/white)
      ctx.fillStyle = "#f5ebd3";
      ctx.beginPath();
      ctx.moveTo(256, 195);
      // Beautiful Bezier Curve for a luxury latte heart shape
      ctx.bezierCurveTo(200, 105, 110, 205, 256, 360);
      ctx.bezierCurveTo(402, 205, 312, 105, 256, 195);
      ctx.fill();

      // Draw nested smaller organic cream heart inside for realistic detail
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.fillStyle = "#fffae8";
      ctx.beginPath();
      ctx.moveTo(256, 210);
      ctx.bezierCurveTo(215, 140, 145, 215, 256, 330);
      ctx.bezierCurveTo(367, 215, 297, 140, 256, 210);
      ctx.fill();

      // Add the "drag-through" center line made by the barista when lifting the pitcher
      ctx.strokeStyle = "#4d230d";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(256, 155);
      ctx.quadraticCurveTo(256, 256, 256, 375);
      ctx.stroke();

      // Fine golden dust details (luxury gold flake effect typical in ultra-premium cafes)
      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 80;
        const x = 256 + Math.cos(angle) * radius;
        const y = 256 + Math.sin(angle) * radius;
        ctx.fillStyle = "rgba(226, 177, 60, 0.9)";
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      return new THREE.CanvasTexture(canvas);
    };

    const latteArtTexture = createLatteArtTexture();

    // 1. Premium Ceramic Cup Material (Physically Based rendering for ceramic glazes)
    const cupMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#151312"), // Default elegant deep obsidian
      roughness: 0.1,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
    });

    // 2. Beautiful Lathe-Generated Designer Cup Profile (for organic, custom architectural curve)
    const points: THREE.Vector2[] = [];
    const heightSteps = 40;
    for (let i = 0; i <= heightSteps; i++) {
      const t = i / heightSteps;
      const y = (t - 0.5) * 1.6; // height from -0.8 to 0.8
      
      // Sophisticated designer cup curve (narrow foot, elegant flare, slightly curved wall)
      let r = 0.9 + Math.sin(t * Math.PI * 0.5) * 0.18;
      if (t < 0.25) {
        r = 0.65 + (t / 0.25) * 0.25; // base taper
      }
      points.push(new THREE.Vector2(r, y));
    }

    const cupBodyGeom = new THREE.LatheGeometry(points, 64);
    const cupBodyMesh = new THREE.Mesh(cupBodyGeom, cupMaterial);
    cupBodyMesh.castShadow = true;
    cupBodyMesh.receiveShadow = true;
    cupGroup.add(cupBodyMesh);

    // 3. Luxurious Polished Gold Trim Material
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#d4af37"), // Genuine Golden Amber
      metalness: 0.95,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    // Elegant Top Golden Lip Highlight Rim
    const rimGoldGeom = new THREE.TorusGeometry(1.08, 0.035, 16, 64);
    const rimGoldMesh = new THREE.Mesh(rimGoldGeom, goldMaterial);
    rimGoldMesh.position.y = 0.8;
    rimGoldMesh.rotation.x = Math.PI / 2;
    cupGroup.add(rimGoldMesh);

    // 4. Ergonomic Luxury Cup Handle (Smooth Torus/Tube mesh)
    const handleGeom = new THREE.TorusGeometry(0.44, 0.11, 24, 64, Math.PI * 1.35);
    const handleMesh = new THREE.Mesh(handleGeom, cupMaterial);
    handleMesh.position.set(-0.85, 0.06, 0);
    handleMesh.rotation.z = Math.PI * 0.32;
    cupGroup.add(handleMesh);

    // Handle Gold Base Accents
    const handleAccentGeom = new THREE.TorusGeometry(0.12, 0.02, 12, 32);
    const handleAccent1 = new THREE.Mesh(handleAccentGeom, goldMaterial);
    handleAccent1.position.set(-0.72, 0.36, 0);
    cupGroup.add(handleAccent1);

    const handleAccent2 = new THREE.Mesh(handleAccentGeom, goldMaterial);
    handleAccent2.position.set(-0.72, -0.24, 0);
    cupGroup.add(handleAccent2);

    // 5. Designer Saucer (Plate underneath)
    const saucerGroup = new THREE.Group();
    saucerGroup.position.set(0, -0.85, 0);
    cupGroup.add(saucerGroup);

    // Create realistic contoured saucer plate
    const saucerPoints: THREE.Vector2[] = [];
    saucerPoints.push(new THREE.Vector2(0, -0.06));
    saucerPoints.push(new THREE.Vector2(0.8, -0.06));
    saucerPoints.push(new THREE.Vector2(1.5, 0.08));
    saucerPoints.push(new THREE.Vector2(1.6, 0.14));
    saucerPoints.push(new THREE.Vector2(1.56, 0.14));
    saucerPoints.push(new THREE.Vector2(1.44, 0.04));
    saucerPoints.push(new THREE.Vector2(0.8, -0.02));
    saucerPoints.push(new THREE.Vector2(0, -0.02));

    const saucerGeom = new THREE.LatheGeometry(saucerPoints, 64);
    const saucerMesh = new THREE.Mesh(saucerGeom, cupMaterial);
    saucerMesh.castShadow = true;
    saucerMesh.receiveShadow = true;
    saucerGroup.add(saucerMesh);

    // Polished gold rim on the saucer plate
    const saucerGoldRimGeom = new THREE.TorusGeometry(1.58, 0.025, 12, 64);
    const saucerGoldRimMesh = new THREE.Mesh(saucerGoldRimGeom, goldMaterial);
    saucerGoldRimMesh.position.y = 0.12;
    saucerGoldRimMesh.rotation.x = Math.PI / 2;
    saucerGroup.add(saucerGoldRimMesh);

    // 6. Coffee Liquid sitting realistically inside the cup
    const coffeeGeom = new THREE.CylinderGeometry(0.97, 0.88, 0.06, 64);
    const coffeeMaterial = new THREE.MeshPhysicalMaterial({
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    if (latteArtTexture) {
      coffeeMaterial.map = latteArtTexture;
    } else {
      coffeeMaterial.color = new THREE.Color("#1a0b02");
    }
    const coffeeMesh = new THREE.Mesh(coffeeGeom, coffeeMaterial);
    coffeeMesh.position.set(0, 0.72, 0);
    coffeeMesh.receiveShadow = true;
    cupGroup.add(coffeeMesh);

    // 7. Dynamic Delicate Steam Particles rising organically
    const steamGroup = new THREE.Group();
    cupGroup.add(steamGroup);

    const steamCount = 14;
    const steamParticles: {
      mesh: THREE.Mesh;
      speed: number;
      angleOffset: number;
      startY: number;
      horizontalRadius: number;
    }[] = [];

    const steamParticleGeom = new THREE.SphereGeometry(0.045, 12, 12);
    const steamParticleMaterial = new THREE.MeshBasicMaterial({
      color: 0xfff3e5,
      transparent: true,
      opacity: 0.18,
    });

    for (let i = 0; i < steamCount; i++) {
      const mesh = new THREE.Mesh(steamParticleGeom, steamParticleMaterial.clone());
      const startY = 0.76 + Math.random() * 0.15;
      const horizontalRadius = 0.12 + Math.random() * 0.35;
      mesh.position.set(
        (Math.random() - 0.5) * 0.5,
        startY,
        (Math.random() - 0.5) * 0.5
      );
      
      const s = 0.6 + Math.random() * 1.8;
      mesh.scale.set(s, s, s);

      steamGroup.add(mesh);
      steamParticles.push({
        mesh,
        speed: 0.007 + Math.random() * 0.011,
        angleOffset: Math.random() * Math.PI * 2,
        startY,
        horizontalRadius,
      });
    }

    // Scroll Milestones and Color Orchestration (Option 1: Midnight Obsidian & Golden Amber Vibe)
    const keyframes: ScrollKeyframe[] = [
      // Hero Section (Centered / Big, polished luxury Obsidian)
      {
        position: isMobile ? { x: 0, y: -0.2, z: 0 } : { x: 1.5, y: 0.1, z: 0 },
        rotation: { x: 0.42, y: -0.65, z: -0.22 },
        scale: isMobile ? 0.95 : 1.35,
        color: new THREE.Color("#110f0e"), // Midnight Obsidian
        metalness: 0.05,
        roughness: 0.1,
      },
      // Ethos Section (Left side, deep golden-plated brass/amber sheen)
      {
        position: isMobile ? { x: 0, y: 0.45, z: 0.15 } : { x: -1.75, y: -0.15, z: 0.4 },
        rotation: { x: 0.75, y: 1.25, z: 0.45 },
        scale: isMobile ? 0.8 : 1.22,
        color: new THREE.Color("#c59b3f"), // Rich Golden Amber
        metalness: 0.85,
        roughness: 0.18,
      },
      // Capabilities Section (Right side, deep metallic graphite)
      {
        position: isMobile ? { x: 0, y: 0.35, z: -0.2 } : { x: 1.85, y: -0.25, z: -0.3 },
        rotation: { x: -0.22, y: 2.9, z: -0.35 },
        scale: isMobile ? 0.82 : 1.25,
        color: new THREE.Color("#181615"), // Charcoal Gold Accent
        metalness: 0.4,
        roughness: 0.15,
      },
      // Click Brewer Campaign Section (Centred behind, colossal and warm ivory crema)
      {
        position: { x: 0, y: isMobile ? 0.5 : 0.75, z: -1.2 },
        rotation: { x: 0.32, y: 4.5, z: 0 },
        scale: isMobile ? 1.35 : 1.82,
        color: new THREE.Color("#ebdcc5"), // Creamy Crema
        metalness: 0.05,
        roughness: 0.22,
      },
      // Contact Section (Corner, compact pure luxury Gold)
      {
        position: isMobile ? { x: 0, y: 0.75, z: 0 } : { x: -1.45, y: -0.65, z: 0.25 },
        rotation: { x: 0.82, y: 5.75, z: 0.22 },
        scale: isMobile ? 0.72 : 0.95,
        color: new THREE.Color("#e0aa3e"), // Luxury Bright Gold
        metalness: 0.9,
        roughness: 0.12,
      },
    ];

    // Scroll management
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      scrollRef.current.targetY = window.scrollY / scrollHeight;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Mouse movement parallax tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Handle Resize
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation for scroll (lerp)
      scrollRef.current.y += (scrollRef.current.targetY - scrollRef.current.y) * 0.085;
      
      // Smooth interpolation for mouse parallax (lerp)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Calculate keyframe index based on scroll progress
      const progress = Math.max(0, Math.min(1, scrollRef.current.y));
      const sectionCount = keyframes.length - 1;
      const rawIndex = progress * sectionCount;
      const index0 = Math.floor(rawIndex);
      const index1 = Math.min(index0 + 1, sectionCount);
      const factor = rawIndex - index0;

      const kf0 = keyframes[index0];
      const kf1 = keyframes[index1];

      // Blend positions
      const posX = THREE.MathUtils.lerp(kf0.position.x, kf1.position.x, factor);
      const posY = THREE.MathUtils.lerp(kf0.position.y, kf1.position.y, factor);
      const posZ = THREE.MathUtils.lerp(kf0.position.z, kf1.position.z, factor);

      // Blend rotations
      const rotX = THREE.MathUtils.lerp(kf0.rotation.x, kf1.rotation.x, factor);
      const rotY = THREE.MathUtils.lerp(kf0.rotation.y, kf1.rotation.y, factor);
      const rotZ = THREE.MathUtils.lerp(kf0.rotation.z, kf1.rotation.z, factor);

      // Blend scale
      const scaleVal = THREE.MathUtils.lerp(kf0.scale, kf1.scale, factor);

      // Blend colors & material attributes in material
      cupMaterial.color.lerpColors(kf0.color, kf1.color, factor);
      
      const targetMetalness = THREE.MathUtils.lerp(kf0.metalness ?? 0.05, kf1.metalness ?? 0.05, factor);
      const targetRoughness = THREE.MathUtils.lerp(kf0.roughness ?? 0.1, kf1.roughness ?? 0.1, factor);
      cupMaterial.metalness = targetMetalness;
      cupMaterial.roughness = targetRoughness;

      // Apply base keyframe values
      cupGroup.position.set(posX, posY, posZ);
      
      // Gentle hovering float animation
      const floatY = Math.sin(elapsedTime * 1.5) * 0.055;
      cupGroup.position.y += floatY;

      // Apply rotation: Add scroll base + constant slow spin + mouse tilt parallax
      cupGroup.rotation.x = rotX + (mouseRef.current.y * 0.16) + Math.sin(elapsedTime * 0.5) * 0.015;
      cupGroup.rotation.y = rotY + (elapsedTime * 0.075) + (mouseRef.current.x * 0.2);
      cupGroup.rotation.z = rotZ + Math.cos(elapsedTime * 0.35) * 0.015;

      // Apply scale
      cupGroup.scale.set(scaleVal, scaleVal, scaleVal);

      // Update Steam Particles
      steamParticles.forEach((particle) => {
        particle.mesh.position.y += particle.speed;
        
        const swayFactor = (particle.mesh.position.y - particle.startY) * 1.8;
        particle.mesh.position.x = Math.sin(elapsedTime * 1.8 + particle.angleOffset) * particle.horizontalRadius * swayFactor;
        particle.mesh.position.z = Math.cos(elapsedTime * 1.4 + particle.angleOffset) * particle.horizontalRadius * swayFactor;

        const maxSteamHeight = 2.0;
        const currentHeight = particle.mesh.position.y - particle.startY;
        const rawOpacity = 1.0 - (currentHeight / maxSteamHeight);
        
        const mat = particle.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, Math.min(0.24, rawOpacity * 0.25));

        const scaleGrow = 1.0 + (currentHeight * 1.3);
        particle.mesh.scale.set(scaleGrow, scaleGrow, scaleGrow);

        if (currentHeight >= maxSteamHeight) {
          particle.mesh.position.y = particle.startY;
          particle.mesh.position.x = (Math.random() - 0.5) * 0.45;
          particle.mesh.position.z = (Math.random() - 0.5) * 0.45;
          mat.opacity = 0.18;
        }
      });

      // Render Scene
      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      cupBodyGeom.dispose();
      rimGoldGeom.dispose();
      handleGeom.dispose();
      handleAccentGeom.dispose();
      saucerGeom.dispose();
      saucerGoldRimGeom.dispose();
      coffeeGeom.dispose();
      steamParticleGeom.dispose();
      if (latteArtTexture) latteArtTexture.dispose();
      
      cupMaterial.dispose();
      goldMaterial.dispose();
      coffeeMaterial.dispose();
      steamParticleMaterial.dispose();
      renderer.dispose();
    };
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-screen cursor-grab active:cursor-grabbing"
      id="3d-canvas-container"
    />
  );
}
