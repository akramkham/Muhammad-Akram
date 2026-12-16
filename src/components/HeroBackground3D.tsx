import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { afterDraw, disposeObject3D, probeWebGL } from '../utils/webglUtils';

export const HeroBackground3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { supported, isSoftwareGl } = probeWebGL();
    if (!supported) {
      setUseFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      setUseFallback(true);
    };

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 720;

      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x080b16, 0.032);

      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 120);
      camera.position.set(0, 0.6, 14);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
      );
      renderer.setSize(width, height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Studio environment reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Three-point warm/cool lighting
      const hemi = new THREE.HemisphereLight(0x6fb1ff, 0x080b16, 0.75);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.4);
      keyLight.position.set(8, 10, 9);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.2);
      rimLight.position.set(-9, -4, -6);
      scene.add(rimLight);

      // Composite 3D Mathematical Sculpture #1: Toroidal Knot + Orbital Rings + Core Icosahedron
      const astrolabeGroup = new THREE.Group();
      astrolabeGroup.position.set(4.4, 0.3, -2.5);

      const knotMat = new THREE.MeshPhysicalMaterial({
        color: 0x287bff,
        metalness: 0.78,
        roughness: 0.18,
        clearcoat: 0.9,
        emissive: 0x0a225c,
        emissiveIntensity: 0.45,
      });
      const knotMesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.45, 0.28, 110, 18, 2, 3),
        knotMat
      );
      astrolabeGroup.add(knotMesh);

      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x00d9ff,
        metalness: 0.88,
        roughness: 0.25,
        emissive: 0x00566b,
        emissiveIntensity: 0.35,
      });
      const ringOuter = new THREE.Mesh(
        new THREE.TorusGeometry(2.6, 0.045, 16, 96),
        ringMat
      );
      ringOuter.rotation.x = Math.PI / 3;
      astrolabeGroup.add(ringOuter);

      const ringInner = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.035, 16, 84),
        new THREE.MeshStandardMaterial({
          color: 0x8b5cf6,
          metalness: 0.85,
          roughness: 0.3,
        })
      );
      ringInner.rotation.y = Math.PI / 4;
      astrolabeGroup.add(ringInner);

      const coreWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.85, 0)),
        new THREE.LineBasicMaterial({
          color: 0x00d9ff,
          transparent: true,
          opacity: 0.75,
        })
      );
      astrolabeGroup.add(coreWire);

      scene.add(astrolabeGroup);

      // Composite 3D Mathematical Sculpture #2: Octahedral Matrix Cage on left
      const latticeGroup = new THREE.Group();
      latticeGroup.position.set(-5.6, -1.6, -4.5);

      const octMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.15, 0),
        new THREE.MeshStandardMaterial({
          color: 0x8b5cf6,
          metalness: 0.7,
          roughness: 0.3,
          transparent: true,
          opacity: 0.42,
        })
      );
      latticeGroup.add(octMesh);

      const octEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.38, 1)),
        new THREE.LineBasicMaterial({
          color: 0x287bff,
          transparent: true,
          opacity: 0.65,
        })
      );
      latticeGroup.add(octEdges);

      const latticeRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.03, 12, 64),
        ringMat
      );
      latticeRing.rotation.x = Math.PI / 2.2;
      latticeGroup.add(latticeRing);

      scene.add(latticeGroup);

      // Instanced geometric particles (zero-allocation particle field)
      const particleCount = 120;
      const particleGeo = new THREE.OctahedronGeometry(0.06, 0);
      const particleMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.4,
        roughness: 0.35,
      });
      const particles = new THREE.InstancedMesh(
        particleGeo,
        particleMat,
        particleCount
      );
      const dummy = new THREE.Object3D();
      const palette = [
        new THREE.Color(0x287bff),
        new THREE.Color(0x00d9ff),
        new THREE.Color(0x8b5cf6),
        new THREE.Color(0x94a3b8),
      ];

      for (let i = 0; i < particleCount; i++) {
        dummy.position.set(
          (Math.random() - 0.5) * 26,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 14 - 3
        );
        dummy.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          0
        );
        const s = 0.6 + Math.random() * 1.1;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
        particles.setColorAt(i, palette[i % palette.length]);
      }
      particles.instanceMatrix.needsUpdate = true;
      if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
      particles.computeBoundingSphere();
      scene.add(particles);

      // Subtle pointer parallax
      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const clock = new THREE.Clock();

      const tick = () => {
        if (disposed || !renderer || !scene) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          astrolabeGroup.rotation.y += delta * 0.25;
          astrolabeGroup.position.y = 0.3 + Math.sin(elapsed * 0.9) * 0.28;
          ringOuter.rotation.z += delta * 0.35;
          ringInner.rotation.x -= delta * 0.28;
          coreWire.rotation.y -= delta * 0.45;

          latticeGroup.rotation.x += delta * 0.18;
          latticeGroup.rotation.y -= delta * 0.22;
          latticeGroup.position.y = -1.6 + Math.cos(elapsed * 0.8) * 0.22;

          particles.rotation.y = elapsed * 0.025;
        }

        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          pointer.x * 0.85,
          3.5,
          delta
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          0.6 + pointer.y * 0.5,
          3.5,
          delta
        );
        camera.lookAt(0, 0, -2);

        renderer.render(scene, camera);

        if (prefersReducedMotion) return;
        if (isSoftwareGl) {
          afterDraw(renderer, tick, (id) => {
            timerId = id;
          });
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(timerId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        renderer?.domElement.removeEventListener(
          'webglcontextlost',
          handleContextLost
        );
        if (scene) disposeObject3D(scene);
        envTex.dispose();
        renderer?.dispose();
      };
    } catch {
      setUseFallback(true);
    }
  }, []);

  // Graceful Canvas 2D fallback if WebGL is unavailable
  useEffect(() => {
    if (!useFallback) return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 720;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle mathematical grid
      ctx.strokeStyle = 'rgba(40, 123, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      nodes.forEach((n) => {
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
        ctx.fillStyle = 'rgba(0, 217, 255, 0.55)';
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [useFallback]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#287BFF]/15 blur-[130px]"
      />
      <div
        className="absolute bottom-0 right-1/5 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/15 blur-[130px]"
      />
      {useFallback ? (
        <canvas ref={fallbackCanvasRef} className="h-full w-full" />
      ) : (
        <div ref={mountRef} className="h-full w-full" />
      )}
    </div>
  );
};
