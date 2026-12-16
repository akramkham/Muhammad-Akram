import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { afterDraw, disposeObject3D, probeWebGL } from '../utils/webglUtils';

export type MathFunctionId = 'quadratic' | 'sine' | 'exponential' | 'gaussian';
type ViewMode = 'surface' | 'curve';

interface MathFunctionSpec {
  id: MathFunctionId;
  label: string;
  formula2D: string;
  formula3D: string;
  derivative: string;
  domainNote: string;
  defaultA: number;
  defaultB: number;
  defaultC: number;
}

const MATH_FUNCTIONS: MathFunctionSpec[] = [
  {
    id: 'quadratic',
    label: 'y = x²',
    formula2D: 'y = a·x² + c',
    formula3D: 'y = a·(x² + z²) / 4 + c',
    derivative: "dy/dx = 2a·x",
    domainNote: 'Polynomial · Parabolic Curvature',
    defaultA: 0.45,
    defaultB: 1.0,
    defaultC: -1.2,
  },
  {
    id: 'sine',
    label: 'y = sin(x)',
    formula2D: 'y = a·sin(b·x + φ) + c',
    formula3D: 'y = a·sin(b·r + φ) / (1 + 0.14r) + c',
    derivative: 'dy/dx = a·b·cos(b·x + φ)',
    domainNote: 'Trigonometric · Harmonic Oscillation',
    defaultA: 1.4,
    defaultB: 1.3,
    defaultC: 0.0,
  },
  {
    id: 'exponential',
    label: 'y = eˣ',
    formula2D: 'y = a·e^(b·x / 2) + c',
    formula3D: 'y = a·e^(b·x / 3)·cos(z / 2) + c',
    derivative: 'dy/dx = (a·b / 2)·e^(b·x / 2)',
    domainNote: 'Exponential · Continuous Growth',
    defaultA: 0.65,
    defaultB: 1.0,
    defaultC: -1.0,
  },
  {
    id: 'gaussian',
    label: 'y = e^(−x²)',
    formula2D: 'y = a·e^(−b·x² / 3) + c',
    formula3D: 'y = a·e^(−b·(x² + z²) / 4) + c',
    derivative: 'dy/dx = −(2a·b·x / 3)·e^(−b·x² / 3)',
    domainNote: 'Probability · Gaussian Distribution',
    defaultA: 2.2,
    defaultB: 1.0,
    defaultC: -0.4,
  },
];

function evaluate2D(
  fn: MathFunctionId,
  x: number,
  a: number,
  b: number,
  c: number,
  phase: number
): number {
  let y = 0;
  switch (fn) {
    case 'quadratic':
      y = a * x * x * 0.35 + c;
      break;
    case 'sine':
      y = a * Math.sin(b * x + phase) + c;
      break;
    case 'exponential':
      y = a * Math.exp((b * x) / 2.2) + c;
      break;
    case 'gaussian':
      y = a * Math.exp((-b * x * x) / 3) + c;
      break;
  }
  return Math.max(-4.2, Math.min(4.2, y));
}

function evaluate3D(
  fn: MathFunctionId,
  x: number,
  z: number,
  a: number,
  b: number,
  c: number,
  phase: number
): number {
  let y = 0;
  switch (fn) {
    case 'quadratic':
      y = a * ((x * x + z * z) * 0.22) + c;
      break;
    case 'sine': {
      const r = Math.sqrt(x * x + z * z);
      y = (a * Math.sin(b * r - phase)) / (1 + 0.14 * r) + c;
      break;
    }
    case 'exponential':
      y = a * Math.exp((b * x) / 3) * Math.cos(z * 0.45) + c;
      break;
    case 'gaussian':
      y = a * Math.exp((-b * (x * x + z * z)) / 4.2) + c;
      break;
  }
  return Math.max(-4.2, Math.min(4.2, y));
}

function createAxisLabelSprite(text: string, colorHex: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 34px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = colorHex;
    ctx.fillText(text, 64, 32);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.1, 0.55, 1);
  return sprite;
}

export const MathematicsLab3D: React.FC = () => {
  const [selectedFn, setSelectedFn] = useState<MathFunctionId>('sine');
  const [viewMode, setViewMode] = useState<ViewMode>('surface');
  const [paramA, setParamA] = useState<number>(1.4);
  const [paramB, setParamB] = useState<number>(1.3);
  const [paramC, setParamC] = useState<number>(0.0);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const [useFallback, setUseFallback] = useState<boolean>(false);
  const [samplePoint, setSamplePoint] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const currentSpec = useMemo(
    () => MATH_FUNCTIONS.find((f) => f.id === selectedFn) || MATH_FUNCTIONS[0],
    [selectedFn]
  );

  // Mutable ref so Three.js animation loop reads latest React state without remounting WebGL
  const paramsRef = useRef({
    fn: selectedFn,
    mode: viewMode,
    a: paramA,
    b: paramB,
    c: paramC,
    animating: isAnimating,
    phase: 0,
    resetCameraRequested: false,
  });

  useEffect(() => {
    paramsRef.current.fn = selectedFn;
    paramsRef.current.mode = viewMode;
    paramsRef.current.a = paramA;
    paramsRef.current.b = paramB;
    paramsRef.current.c = paramC;
    paramsRef.current.animating = isAnimating;
  }, [selectedFn, viewMode, paramA, paramB, paramC, isAnimating]);

  const handleSelectFunction = (spec: MathFunctionSpec) => {
    setSelectedFn(spec.id);
    setParamA(spec.defaultA);
    setParamB(spec.defaultB);
    setParamC(spec.defaultC);
    paramsRef.current.phase = 0;
  };

  const handleResetGraph = () => {
    setParamA(currentSpec.defaultA);
    setParamB(currentSpec.defaultB);
    setParamC(currentSpec.defaultC);
    setIsAnimating(true);
    paramsRef.current.phase = 0;
    paramsRef.current.resetCameraRequested = true;
  };

  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);

  // Primary Three.js 3D Coordinate Lab
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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
      const width = container.clientWidth || 780;
      const height = container.clientHeight || 460;

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080b16);
      scene.fog = new THREE.FogExp2(0x080b16, 0.03);

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      const defaultCamPos = new THREE.Vector3(7.4, 5.2, 8.6);
      camera.position.copy(defaultCamPos);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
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

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.minDistance = 4;
      controls.maxDistance = 18;
      controls.target.set(0, 0, 0);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Studio Lighting
      scene.add(new THREE.HemisphereLight(0x7cc4ff, 0x0b1224, 0.85));
      const key = new THREE.DirectionalLight(0xffffff, 1.3);
      key.position.set(6, 10, 8);
      scene.add(key);

      // 3D Coordinate Grid & Axes
      const grid = new THREE.GridHelper(10, 10, 0x287bff, 0x162447);
      grid.position.y = -0.02;
      scene.add(grid);

      const axesGroup = new THREE.Group();
      const axisLen = 4.6;

      const makeAxis = (
        dir: THREE.Vector3,
        color: number,
        labelText: string,
        labelColor: string
      ) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          dir.clone().multiplyScalar(-axisLen),
          dir.clone().multiplyScalar(axisLen),
        ]);
        const line = new THREE.Line(
          lineGeo,
          new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: 0.75,
          })
        );
        axesGroup.add(line);

        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(0.11, 0.34, 14),
          new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.3 })
        );
        cone.position.copy(dir).multiplyScalar(axisLen);
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        axesGroup.add(cone);

        const sprite = createAxisLabelSprite(labelText, labelColor);
        sprite.position.copy(dir).multiplyScalar(axisLen + 0.55);
        axesGroup.add(sprite);
      };

      makeAxis(new THREE.Vector3(1, 0, 0), 0x287bff, '+X', '#60a5fa');
      makeAxis(new THREE.Vector3(0, 1, 0), 0x00d9ff, '+Y', '#00d9ff');
      makeAxis(new THREE.Vector3(0, 0, 1), 0x8b5cf6, '+Z', '#a78bfa');
      scene.add(axesGroup);

      // Dynamic 3D Surface Grid Mesh
      const segs = 36;
      const span = 8;
      const surfaceGeo = new THREE.PlaneGeometry(span, span, segs, segs);
      surfaceGeo.rotateX(-Math.PI / 2);
      const count = surfaceGeo.attributes.position.count;
      const colors = new Float32Array(count * 3);
      surfaceGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const surfaceMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        metalness: 0.25,
        roughness: 0.35,
        transparent: true,
        opacity: 0.72,
      });
      const surfaceMesh = new THREE.Mesh(surfaceGeo, surfaceMat);
      scene.add(surfaceMesh);

      const wireframeMesh = new THREE.Mesh(
        surfaceGeo,
        new THREE.MeshBasicMaterial({
          color: 0x00d9ff,
          wireframe: true,
          transparent: true,
          opacity: 0.16,
        })
      );
      scene.add(wireframeMesh);

      // 2D/3D Primary Curve Line (along Z = 0)
      const curvePointsCount = 120;
      const curvePositions = new Float32Array(curvePointsCount * 3);
      const curveGeo = new THREE.BufferGeometry();
      curveGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(curvePositions, 3)
      );
      const curveLine = new THREE.Line(
        curveGeo,
        new THREE.LineBasicMaterial({ color: 0x00d9ff, linewidth: 2 })
      );
      scene.add(curveLine);

      // Animated Glowing Tracer Sphere + Drop-line to X-axis
      const tracerMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 20, 20),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0x00d9ff,
          emissiveIntensity: 1.2,
          roughness: 0.15,
        })
      );
      scene.add(tracerMesh);

      const dropLinePositions = new Float32Array(6);
      const dropLineGeo = new THREE.BufferGeometry();
      dropLineGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(dropLinePositions, 3)
      );
      const dropLine = new THREE.Line(
        dropLineGeo,
        new THREE.LineBasicMaterial({
          color: 0x8b5cf6,
          transparent: true,
          opacity: 0.85,
        })
      );
      scene.add(dropLine);

      const colorLow = new THREE.Color(0x287bff);
      const colorMid = new THREE.Color(0x8b5cf6);
      const colorHigh = new THREE.Color(0x00d9ff);
      const tempColor = new THREE.Color();

      const updateGeometry = (phase: number, elapsed: number) => {
        const { fn, mode, a, b, c } = paramsRef.current;

        const showSurface = mode === 'surface';
        surfaceMesh.visible = showSurface;
        wireframeMesh.visible = showSurface;

        if (showSurface) {
          const posAttr = surfaceGeo.attributes.position as THREE.BufferAttribute;
          const colAttr = surfaceGeo.attributes.color as THREE.BufferAttribute;
          for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            const y = evaluate3D(fn, x, z, a, b, c, phase);
            posAttr.setY(i, y);

            const t = THREE.MathUtils.clamp((y + 3) / 6, 0, 1);
            if (t < 0.5) {
              tempColor.lerpColors(colorLow, colorMid, t * 2);
            } else {
              tempColor.lerpColors(colorMid, colorHigh, (t - 0.5) * 2);
            }
            colAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
          }
          posAttr.needsUpdate = true;
          colAttr.needsUpdate = true;
          surfaceGeo.computeVertexNormals();
        }

        // Update 2D curve along z = 0
        const lineAttr = curveGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < curvePointsCount; i++) {
          const t = i / (curvePointsCount - 1);
          const x = -4 + t * 8;
          const y = evaluate2D(fn, x, a, b, c, phase);
          lineAttr.setXYZ(i, x, y + 0.03, 0);
        }
        lineAttr.needsUpdate = true;

        // Update tracer bead position
        const tracerX = Math.sin(elapsed * 0.85) * 3.4;
        const tracerY = evaluate2D(fn, tracerX, a, b, c, phase);
        tracerMesh.position.set(tracerX, tracerY + 0.03, 0);

        const dropAttr = dropLineGeo.attributes.position as THREE.BufferAttribute;
        dropAttr.setXYZ(0, tracerX, 0, 0);
        dropAttr.setXYZ(1, tracerX, tracerY + 0.03, 0);
        dropAttr.needsUpdate = true;

        return { x: tracerX, y: tracerY };
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 780;
        const h = container.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const clock = new THREE.Clock();
      let hudThrottle = 0;

      const tick = () => {
        if (disposed || !renderer || !scene) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        if (paramsRef.current.resetCameraRequested) {
          camera.position.copy(defaultCamPos);
          controls.target.set(0, 0, 0);
          paramsRef.current.resetCameraRequested = false;
        }

        if (paramsRef.current.animating) {
          paramsRef.current.phase += delta * 1.45;
        }

        const pt = updateGeometry(paramsRef.current.phase, elapsed);

        hudThrottle += delta;
        if (hudThrottle > 0.1) {
          hudThrottle = 0;
          setSamplePoint({
            x: Number(pt.x.toFixed(2)),
            y: Number(pt.y.toFixed(2)),
          });
        }

        controls.update();
        renderer.render(scene, camera);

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
        window.removeEventListener('resize', onResize);
        renderer?.domElement.removeEventListener(
          'webglcontextlost',
          handleContextLost
        );
        controls.dispose();
        if (scene) disposeObject3D(scene);
        envTex.dispose();
        renderer?.dispose();
      };
    } catch {
      setUseFallback(true);
    }
  }, []);

  // Canvas 2D Fallback for environments without WebGL
  useEffect(() => {
    if (!useFallback) return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 720;
      canvas.height = canvas.parentElement?.clientHeight || 420;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const { fn, a, b, c, animating } = paramsRef.current;
      if (animating) phase += 0.03;

      ctx.fillStyle = '#080B16';
      ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = 'rgba(40, 123, 255, 0.12)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Axes
      const cx = w / 2;
      const cy = h / 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      // Curve
      ctx.strokeStyle = '#00D9FF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const scaleX = w / 10;
      const scaleY = h / 9;
      for (let px = 0; px <= w; px += 4) {
        const x = (px - cx) / scaleX;
        const y = evaluate2D(fn, x, a, b, c, phase);
        const py = cy - y * scaleY;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [useFallback]);

  return (
    <section
      id="math-lab"
      className="relative border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
              Interactive 3D Mathematics Lab
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Real-Time 3D Function & Manifold Explorer
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Drag to orbit the 3D coordinate space, switch between 3D surfaces
              and curves, and adjust parameters live to observe curvature,
              oscillation, and exponential behavior.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101A35]/80 p-1.5 self-start">
            <button
              type="button"
              onClick={() => setViewMode('surface')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                viewMode === 'surface'
                  ? 'bg-[#287BFF] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3D Surface + Curve
            </button>
            <button
              type="button"
              onClick={() => setViewMode('curve')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                viewMode === 'curve'
                  ? 'bg-[#287BFF] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3D Curve Only
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* 3D Canvas Viewport */}
          <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[470px] rounded-2xl border border-white/15 bg-[#080B16] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            {useFallback ? (
              <canvas ref={fallbackCanvasRef} className="h-full w-full block" />
            ) : (
              <div ref={mountRef} className="h-full w-full min-h-[380px] sm:min-h-[470px]" />
            )}

            {/* Top-left crisp formula readout (solid/rgba surface, no backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/10 bg-[#080B16]/90 px-4 py-2.5">
              <div className="font-mono text-sm font-semibold text-[#00D9FF]">
                {viewMode === 'surface'
                  ? currentSpec.formula3D
                  : currentSpec.formula2D}
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                {currentSpec.domainNote}
              </div>
            </div>

            {/* Bottom-right live coordinate readout */}
            <div className="pointer-events-none absolute right-4 bottom-4 rounded-xl border border-white/10 bg-[#080B16]/90 px-3.5 py-2 font-mono text-xs text-slate-200 tabular-nums">
              x = {samplePoint.x.toFixed(2)} · y = {samplePoint.y.toFixed(2)}
            </div>
          </div>

          {/* Interactive Controls Panel */}
          <div className="lg:col-span-4 glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Function Selector */}
              <div>
                <p className="text-xs font-semibold text-slate-400 mb-2.5">
                  Select Mathematical Function
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {MATH_FUNCTIONS.map((spec) => {
                    const active = spec.id === selectedFn;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => handleSelectFunction(spec)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 font-mono text-xs font-semibold whitespace-nowrap transition-all ${
                          active
                            ? 'border-[#00D9FF] bg-[#287BFF]/25 text-white shadow-[0_0_16px_rgba(0,217,255,0.25)]'
                            : 'border-white/10 bg-[#080B16]/60 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {spec.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Parameter Sliders */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="param-a" className="text-slate-300 font-medium">
                      Amplitude / Scale (a)
                    </label>
                    <span className="font-mono text-[#00D9FF] tabular-nums">
                      {paramA.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="param-a"
                    type="range"
                    min="-2.5"
                    max="2.5"
                    step="0.05"
                    value={paramA}
                    onChange={(e) => setParamA(parseFloat(e.target.value))}
                    className="lab-slider w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="param-b" className="text-slate-300 font-medium">
                      Frequency / Rate (b)
                    </label>
                    <span className="font-mono text-[#00D9FF] tabular-nums">
                      {paramB.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="param-b"
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.1"
                    value={paramB}
                    onChange={(e) => setParamB(parseFloat(e.target.value))}
                    className="lab-slider w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="param-c" className="text-slate-300 font-medium">
                      Vertical Shift (c)
                    </label>
                    <span className="font-mono text-[#00D9FF] tabular-nums">
                      {paramC.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="param-c"
                    type="range"
                    min="-2.0"
                    max="2.0"
                    step="0.1"
                    value={paramC}
                    onChange={(e) => setParamC(parseFloat(e.target.value))}
                    className="lab-slider w-full"
                  />
                </div>
              </div>

              {/* Analytical Derivative Reference */}
              <div className="rounded-xl border border-white/10 bg-[#080B16]/75 p-4 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-400">
                  Symbolic Derivative
                </p>
                <p className="font-mono text-xs text-[#8B5CF6]">
                  {currentSpec.derivative}
                </p>
              </div>
            </div>

            {/* Lab Action Buttons */}
            <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsAnimating((prev) => !prev)}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D9FF]/50"
              >
                {isAnimating ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#00D9FF]" />
                    Pause Motion
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#00D9FF]" />
                    Animate Curve
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResetGraph}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#287BFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e68e6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Graph
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
