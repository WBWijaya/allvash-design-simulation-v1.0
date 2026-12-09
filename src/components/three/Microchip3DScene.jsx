import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DIE_BLOCKS, CAMERA_PRESETS } from '../../data/chipSimulatorData';
import WebGLErrorBoundary from './WebGLErrorBoundary';

// ---------------------------------------------------------------------------
// Studio PBR Environment via PMREMGenerator + RoomEnvironment
// ---------------------------------------------------------------------------
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.9;

    return () => {
      scene.environment = null;
      envRT.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

// ---------------------------------------------------------------------------
// High-Resolution Procedural CanvasTextures (1024x1024)
// ---------------------------------------------------------------------------
function createSubstrateTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Deep semiconductor ABF substrate base
  ctx.fillStyle = '#0E241E';
  ctx.fillRect(0, 0, size, size);

  // Subtle woven fiberglass micro-texture
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Dense copper fan-out routing traces under solder mask
  ctx.strokeStyle = 'rgba(186, 134, 72, 0.34)';
  ctx.lineWidth = 2;
  const cx = size / 2;
  const cy = size / 2;
  for (let i = -18; i <= 18; i += 1) {
    const offset = i * 22;
    // Top & bottom fanout
    ctx.beginPath();
    ctx.moveTo(cx + offset * 0.6, cy - 170);
    ctx.lineTo(cx + offset, cy - 260);
    ctx.lineTo(cx + offset, 68);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + offset * 0.6, cy + 170);
    ctx.lineTo(cx + offset, cy + 260);
    ctx.lineTo(cx + offset, size - 68);
    ctx.stroke();

    // Left & right fanout
    ctx.beginPath();
    ctx.moveTo(cx - 170, cy + offset * 0.6);
    ctx.lineTo(cx - 260, cy + offset);
    ctx.lineTo(68, cy + offset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 170, cy + offset * 0.6);
    ctx.lineTo(cx + 260, cy + offset);
    ctx.lineTo(size - 68, cy + offset);
    ctx.stroke();
  }

  // Perimeter gold-plated contact pads & micro-vias
  ctx.fillStyle = '#D4AF5A';
  for (let i = 0; i < 24; i += 1) {
    const p = 74 + i * 38;
    ctx.fillRect(p, 26, 18, 22);
    ctx.fillRect(p, size - 48, 18, 22);
    ctx.fillRect(26, p, 22, 18);
    ctx.fillRect(size - 48, p, 22, 18);
  }

  // Gold fiducial alignment rings at corners
  const fiducials = [
    [92, 92],
    [size - 92, 92],
    [92, size - 92],
    [size - 92, size - 92],
  ];
  fiducials.forEach(([fx, fy]) => {
    ctx.strokeStyle = '#E0C068';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(fx, fy, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#E0C068';
    ctx.beginPath();
    ctx.arc(fx, fy, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Pin-1 orientation triangle (bottom-left)
  ctx.fillStyle = '#E5C675';
  ctx.beginPath();
  ctx.moveTo(42, size - 42);
  ctx.lineTo(78, size - 42);
  ctx.lineTo(42, size - 78);
  ctx.closePath();
  ctx.fill();

  // Die mounting keep-out frame
  ctx.strokeStyle = 'rgba(220, 195, 120, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(182, 182, size - 364, size - 364);

  // Subtle substrate silkscreen
  ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
  ctx.font = '600 18px monospace';
  ctx.fillText('ALLVASH ABF-12L REV.4B', 110, size - 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createDieLithographyTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Monocrystalline silicon dark slate-indigo base
  ctx.fillStyle = '#121722';
  ctx.fillRect(0, 0, size, size);

  // Outer silicon scribe seal ring
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, size - 28, size - 28);

  // Fine wafer lithography micro-grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  for (let i = 28; i < size - 28; i += 12) {
    ctx.beginPath();
    ctx.moveTo(i, 28);
    ctx.lineTo(i, size - 28);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(28, i);
    ctx.lineTo(size - 28, i);
    ctx.stroke();
  }

  // Helper to draw dense realistic silicon sub-macros
  const drawMacro = (x, y, w, h, cols, rows, baseFill, stripeColor) => {
    ctx.fillStyle = baseFill;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const bx = x + c * cw + 4;
        const by = y + r * ch + 4;
        const bw = cw - 8;
        const bh = ch - 8;
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(148,163,184,0.04)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = stripeColor;
        for (let sy = by + 4; sy < by + bh - 4; sy += 6) {
          ctx.fillRect(bx + 3, sy, bw - 6, 1.5);
        }
      }
    }
  };

  // 1. Compute Array (Top-Left): 4x4 P/E Core Clusters
  drawMacro(48, 48, 430, 430, 4, 4, '#1B2434', 'rgba(148, 185, 225, 0.28)');

  // 2. Neural Engine Matrix (Top-Right): 6x6 Systolic Tiles
  drawMacro(512, 48, 464, 430, 6, 6, '#1E2235', 'rgba(196, 181, 253, 0.22)');

  // 3. L3 Shared SRAM Banks (Bottom-Left): 8x4 ultra-regular SRAM arrays
  drawMacro(48, 520, 620, 456, 8, 4, '#18222B', 'rgba(203, 213, 225, 0.28)');

  // 4. SerDes I/O PHY (Bottom-Right Upper)
  drawMacro(702, 520, 274, 212, 4, 2, '#22262E', 'rgba(217, 179, 108, 0.34)');

  // 5. Power Gate & Telemetry (Bottom-Right Lower)
  drawMacro(702, 762, 274, 214, 3, 2, '#1A1E24', 'rgba(166, 166, 166, 0.32)');

  // Coherent central cross-die bus trunk
  ctx.fillStyle = 'rgba(214, 158, 92, 0.45)';
  ctx.fillRect(486, 40, 16, 450);
  ctx.fillRect(40, 492, size - 80, 16);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createBeolTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(18, 28, 40, 0.42)';
  ctx.fillRect(0, 0, size, size);

  // Ultra-dense horizontal & vertical copper metal tiers
  ctx.strokeStyle = 'rgba(214, 148, 86, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 24; i < size - 24; i += 16) {
    ctx.beginPath();
    ctx.moveTo(24, i);
    ctx.lineTo(size - 24, i);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(235, 178, 114, 0.42)';
  ctx.lineWidth = 1.5;
  for (let i = 24; i < size - 24; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 24);
    ctx.lineTo(i, size - 24);
    ctx.stroke();
  }

  // Micro-via pads at intersections
  ctx.fillStyle = '#F0C086';
  for (let x = 48; x < size - 48; x += 48) {
    for (let y = 48; y < size - 48; y += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createIhsTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Brushed nickel-plated copper metallic base
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#9DA3AE');
  grad.addColorStop(0.45, '#B7BDC8');
  grad.addColorStop(1, '#858C97');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine horizontal brushed metal grain
  for (let y = 0; y < size; y += 2) {
    const alpha = (y % 6 === 0 ? 0.08 : 0.035);
    ctx.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(20,24,30,${alpha})`;
    ctx.fillRect(0, y, size, 1);
  }

  // Machined chamfer border
  ctx.strokeStyle = 'rgba(30, 34, 40, 0.35)';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, size - 48, size - 48);

  // Laser-etched industrial semiconductor markings
  ctx.fillStyle = '#2B3038';
  ctx.font = '700 68px Poppins, sans-serif';
  ctx.fillText('ALLVASH', 120, 270);

  ctx.font = '600 32px monospace';
  ctx.fillText('AV-3N · 3NM GAA', 124, 336);

  ctx.fillStyle = '#3F4652';
  ctx.font = '500 24px monospace';
  ctx.fillText('MONOLITHIC SILICON ARCHITECTURE', 124, 392);
  ctx.fillText('LOT 2648A · 82.4B TRANSISTORS', 124, 434);

  // Subtle horizontal divider rule
  ctx.fillStyle = 'rgba(43, 48, 56, 0.4)';
  ctx.fillRect(124, 476, 520, 3);

  // Pin-1 corner triangle etched on IHS
  ctx.fillStyle = '#2B3038';
  ctx.beginPath();
  ctx.moveTo(86, size - 86);
  ctx.lineTo(138, size - 86);
  ctx.lineTo(86, size - 138);
  ctx.closePath();
  ctx.fill();

  // Miniature 2D DataMatrix optical code (bottom-right)
  const dmX = size - 230;
  const dmY = size - 230;
  const cell = 12;
  ctx.fillStyle = '#2A2F37';
  for (let r = 0; r < 10; r += 1) {
    for (let c = 0; c < 10; c += 1) {
      if (r === 0 || c === 0 || (r * 7 + c * 13) % 3 === 0) {
        ctx.fillRect(dmX + c * cell, dmY + r * cell, cell - 2, cell - 2);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// ---------------------------------------------------------------------------
// 3D Instanced Micro-Hardware Arrays
// ---------------------------------------------------------------------------
function SmdMlccArray() {
  const bodyRef = useRef(null);
  const capARef = useRef(null);
  const capBRef = useRef(null);

  const items = useMemo(() => {
    const list = [];
    const ring = 1.84;
    // 11 SMD MLCC decoupling capacitors along each of the 4 sides = 44 real 3D capacitors
    for (let i = -5; i <= 5; i += 1) {
      const p = i * 0.28;
      list.push({ x: p, z: -ring, rotY: 0 });
      list.push({ x: p, z: ring, rotY: 0 });
      list.push({ x: -ring, z: p, rotY: Math.PI / 2 });
      list.push({ x: ring, z: p, rotY: Math.PI / 2 });
    }
    return list;
  }, []);

  useEffect(() => {
    if (!bodyRef.current || !capARef.current || !capBRef.current) return;
    const dummy = new THREE.Object3D();

    items.forEach((it, idx) => {
      // Ceramic capacitor body
      dummy.position.set(it.x, 0.135, it.z);
      dummy.rotation.set(0, it.rotY, 0);
      dummy.updateMatrix();
      bodyRef.current.setMatrixAt(idx, dummy.matrix);

      // Left & right silver solder terminals
      const dx = Math.cos(it.rotY) * 0.068;
      const dz = -Math.sin(it.rotY) * 0.068;

      dummy.position.set(it.x - dx, 0.135, it.z - dz);
      dummy.updateMatrix();
      capARef.current.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(it.x + dx, 0.135, it.z + dz);
      dummy.updateMatrix();
      capBRef.current.setMatrixAt(idx, dummy.matrix);
    });

    bodyRef.current.instanceMatrix.needsUpdate = true;
    capARef.current.instanceMatrix.needsUpdate = true;
    capBRef.current.instanceMatrix.needsUpdate = true;
  }, [items]);

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[null, null, items.length]} castShadow>
        <boxGeometry args={[0.11, 0.062, 0.075]} />
        <meshStandardMaterial color="#8F6E4A" metalness={0.25} roughness={0.42} />
      </instancedMesh>
      <instancedMesh ref={capARef} args={[null, null, items.length]}>
        <boxGeometry args={[0.032, 0.066, 0.078]} />
        <meshStandardMaterial color="#D8DDE6" metalness={0.95} roughness={0.18} />
      </instancedMesh>
      <instancedMesh ref={capBRef} args={[null, null, items.length]}>
        <boxGeometry args={[0.032, 0.066, 0.078]} />
        <meshStandardMaterial color="#D8DDE6" metalness={0.95} roughness={0.18} />
      </instancedMesh>
    </group>
  );
}

function BgaSolderBallGrid() {
  const instRef = useRef(null);
  const grid = 16;
  const count = grid * grid;

  useEffect(() => {
    if (!instRef.current) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    const span = 3.9;
    const step = span / (grid - 1);
    const start = -span / 2;

    for (let x = 0; x < grid; x += 1) {
      for (let z = 0; z < grid; z += 1) {
        dummy.position.set(start + x * step, -0.132, start + z * step);
        dummy.updateMatrix();
        instRef.current.setMatrixAt(idx, dummy.matrix);
        idx += 1;
      }
    }
    instRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={instRef} args={[null, null, count]}>
      <sphereGeometry args={[0.042, 10, 10]} />
      <meshStandardMaterial color="#C8CFD9" metalness={0.95} roughness={0.16} />
    </instancedMesh>
  );
}

function C4MicroBumpArray({ highlighted }) {
  const instRef = useRef(null);
  const grid = 18;
  const count = grid * grid; // 324 realistic micro-scale C4 flip-chip bumps

  useEffect(() => {
    if (!instRef.current) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    const span = 2.52;
    const step = span / (grid - 1);
    const start = -span / 2;

    for (let x = 0; x < grid; x += 1) {
      for (let z = 0; z < grid; z += 1) {
        dummy.position.set(start + x * step, 0, start + z * step);
        dummy.updateMatrix();
        instRef.current.setMatrixAt(idx, dummy.matrix);
        idx += 1;
      }
    }
    instRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh ref={instRef} args={[null, null, count]}>
        <sphereGeometry args={[0.026, 10, 10]} />
        <meshStandardMaterial
          color={highlighted ? '#FFFFFF' : '#C6CDD8'}
          metalness={0.96}
          roughness={0.16}
          emissive={highlighted ? '#64748B' : '#000000'}
          emissiveIntensity={highlighted ? 0.35 : 0}
        />
      </instancedMesh>
      {/* Capillary epoxy underfill collar */}
      <mesh position={[0, -0.012, 0]}>
        <boxGeometry args={[2.86, 0.014, 2.86]} />
        <meshStandardMaterial color="#1A1D22" transparent opacity={0.45} roughness={0.6} />
      </mesh>
    </group>
  );
}

// Coherent BEOL signal flow paths
const SIGNAL_PATHS = [
  [[-1.18, -1.0], [-1.18, 0.62], [0.88, 0.62]],
  [[-0.62, -1.05], [0.64, -1.05], [0.64, 0.42]],
  [[-1.05, -0.1], [1.08, -0.1]],
  [[-0.38, 1.0], [0.95, 1.0], [0.95, -0.52]],
  [[0.02, -1.2], [0.02, 1.15]],
  [[-1.15, 0.28], [0.28, 0.28], [0.28, -0.78]],
];

function BeolSignalPulses({ active, workloadPct }) {
  const meshRefs = useRef([]);
  const speedScale = 0.45 + ((workloadPct - 25) / 73) * 1.15;

  const configs = useMemo(() => {
    const arr = [];
    SIGNAL_PATHS.forEach((pts, pIdx) => {
      for (let k = 0; k < 3; k += 1) {
        arr.push({ pts, offset: (pIdx * 0.13 + k * 0.33) % 1 });
      }
    });
    return arr;
  }, []);

  useFrame((state) => {
    if (!active) return;
    const tBase = state.clock.elapsedTime * 0.34 * speedScale;
    configs.forEach((cfg, idx) => {
      const m = meshRefs.current[idx];
      if (!m) return;
      const u = (tBase + cfg.offset) % 1;
      const segs = cfg.pts.length - 1;
      const scaled = u * segs;
      const si = Math.min(segs - 1, Math.floor(scaled));
      const lu = scaled - si;
      const a = cfg.pts[si];
      const b = cfg.pts[si + 1];
      m.position.set(
        THREE.MathUtils.lerp(a[0], b[0], lu),
        0.045,
        THREE.MathUtils.lerp(a[1], b[1], lu)
      );
    });
  });

  if (!active) return null;

  return (
    <group>
      {configs.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshStandardMaterial
            color="#FEF3C7"
            emissive="#F59E0B"
            emissiveIntensity={2.6}
            roughness={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

function getThermalColor(workloadPct, heatFactor) {
  const norm = Math.max(0, Math.min(1, (workloadPct - 25) / 73));
  const intensity = Math.min(1, norm * (0.62 + heatFactor * 1.65));
  const cool = new THREE.Color('#2563EB');
  const warm = new THREE.Color('#D97706');
  const hot = new THREE.Color('#DC2626');
  if (intensity < 0.55) {
    return cool.lerp(warm, intensity / 0.55);
  }
  return warm.lerp(hot, (intensity - 0.55) / 0.45);
}

// ---------------------------------------------------------------------------
// Complete 5-Tier Photorealistic Flip-Chip BGA SoC Assembly
// ---------------------------------------------------------------------------
function RealisticMicrochipAssembly({
  explodeAmount,
  mode,
  workloadPct,
  selectedLayerId,
  selectedBlockId,
  onSelectLayer,
  onSelectBlock,
}) {
  const substrateRef = useRef(null);
  const bumpsRef = useRef(null);
  const beolRef = useRef(null);
  const dieRef = useRef(null);
  const ihsRef = useRef(null);

  const textures = useMemo(() => {
    return {
      substrate: createSubstrateTexture(),
      die: createDieLithographyTexture(),
      beol: createBeolTexture(),
      ihs: createIhsTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.substrate.dispose();
      textures.die.dispose();
      textures.beol.dispose();
      textures.ihs.dispose();
    };
  }, [textures]);

  // Automatically open stack gently in inspector/thermal/signal modes so internal tiers stay clearly inspectable
  const effectiveExplode =
    mode === 'inspector' || mode === 'thermal'
      ? Math.max(explodeAmount, 0.72)
      : mode === 'signal'
        ? Math.max(explodeAmount, 0.62)
        : explodeAmount;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * 6;

    // Strict (0, y, 0) vertical alignment — guaranteed zero Z-fighting
    const ySub = -0.45 - effectiveExplode * 0.55;
    const yBumps = -0.22 - effectiveExplode * 0.1;
    const yBeol = -0.05 + effectiveExplode * 0.32;
    const yDie = 0.12 + effectiveExplode * 0.82;
    const yIhs = 0.34 + effectiveExplode * 1.48;

    if (substrateRef.current)
      substrateRef.current.position.y = THREE.MathUtils.lerp(substrateRef.current.position.y, ySub, dt);
    if (bumpsRef.current)
      bumpsRef.current.position.y = THREE.MathUtils.lerp(bumpsRef.current.position.y, yBumps, dt);
    if (beolRef.current)
      beolRef.current.position.y = THREE.MathUtils.lerp(beolRef.current.position.y, yBeol, dt);
    if (dieRef.current)
      dieRef.current.position.y = THREE.MathUtils.lerp(dieRef.current.position.y, yDie, dt);
    if (ihsRef.current)
      ihsRef.current.position.y = THREE.MathUtils.lerp(ihsRef.current.position.y, yIhs, dt);
  });

  const isLidGhost = mode === 'inspector' || mode === 'thermal';

  return (
    <group position={[0, 0, 0]}>
      {/* LAYER 5: Multi-Layer ABF Organic Substrate + 44 SMD MLCCs + Bottom BGA Grid */}
      <group
        ref={substrateRef}
        position={[0, -0.45, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer('substrate');
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.5, 0.2, 4.5]} />
          <meshStandardMaterial
            map={textures.substrate}
            metalness={0.35}
            roughness={0.42}
            emissive={selectedLayerId === 'substrate' ? '#134E4A' : '#000000'}
            emissiveIntensity={selectedLayerId === 'substrate' ? 0.35 : 0}
          />
        </mesh>
        <SmdMlccArray />
        <BgaSolderBallGrid />
      </group>

      {/* LAYER 4: Flip-Chip C4 Solder Micro-Bumps (324 Micro-Spheres) */}
      <group
        ref={bumpsRef}
        position={[0, -0.22, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer('bumps');
        }}
      >
        <C4MicroBumpArray highlighted={selectedLayerId === 'bumps'} />
      </group>

      {/* LAYER 3: BEOL Copper Interconnect & Redistribution Stack */}
      <group
        ref={beolRef}
        position={[0, -0.05, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer('beol');
        }}
      >
        <mesh>
          <boxGeometry args={[2.94, 0.052, 2.94]} />
          <meshPhysicalMaterial
            map={textures.beol}
            transparent
            opacity={mode === 'signal' ? 0.85 : 0.62}
            metalness={0.65}
            roughness={0.2}
            emissive={mode === 'signal' || selectedLayerId === 'beol' ? '#92400E' : '#000000'}
            emissiveIntensity={mode === 'signal' ? 0.45 : selectedLayerId === 'beol' ? 0.25 : 0}
          />
        </mesh>
        <BeolSignalPulses active={mode === 'signal'} workloadPct={workloadPct} />
      </group>

      {/* LAYER 2: Monolithic 3nm GAA Silicon Die (Real Die-Shot Lithography) */}
      <group ref={dieRef} position={[0, 0.12, 0]}>
        <mesh
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            onSelectLayer('feol');
          }}
        >
          <boxGeometry args={[2.98, 0.11, 2.98]} />
          <meshPhysicalMaterial
            map={textures.die}
            metalness={0.78}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.78}
            iridescenceIOR={1.38}
            iridescenceThicknessRange={[180, 480]}
          />
        </mesh>

        {/* 5 Precision Interactive Die-Domain Overlays (Flush & Directly Clickable) */}
        {DIE_BLOCKS.map((block) => {
          const isSelected = selectedBlockId === block.id;
          const isThermal = mode === 'thermal';
          const isInspector = mode === 'inspector';
          const thermalCol = getThermalColor(workloadPct, block.heatFactor);

          return (
            <mesh
              key={block.id}
              position={[block.pos[0], 0.064 + (isSelected && isInspector ? 0.012 : 0), block.pos[1]]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectBlock(block.id);
                onSelectLayer('feol');
              }}
            >
              <boxGeometry args={[block.size[0], 0.016, block.size[1]]} />
              <meshPhysicalMaterial
                color={isThermal ? thermalCol : isSelected ? '#F8FAFC' : '#334155'}
                transparent
                opacity={isThermal ? 0.72 : isSelected ? 0.52 : isInspector ? 0.24 : 0.08}
                metalness={0.4}
                roughness={0.2}
                emissive={isThermal ? thermalCol : isSelected ? '#94A3B8' : '#000000'}
                emissiveIntensity={isThermal ? 0.85 : isSelected ? 0.65 : 0}
              />
            </mesh>
          );
        })}
      </group>

      {/* LAYER 1: Stepped Nickel-Plated Copper IHS + Indium TIM */}
      <group
        ref={ihsRef}
        position={[0, 0.34, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer('ihs');
        }}
      >
        {/* Indium TIM thermal interface pad underneath lid */}
        <mesh position={[0, -0.055, 0]}>
          <boxGeometry args={[2.68, 0.022, 2.68]} />
          <meshStandardMaterial
            color="#C9CFD8"
            metalness={0.94}
            roughness={0.26}
            transparent={isLidGhost}
            opacity={isLidGhost ? 0.22 : 1}
          />
        </mesh>

        {/* Lower IHS mounting flange */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.12, 0.095, 4.12]} />
          <meshPhysicalMaterial
            color="#8D949F"
            metalness={0.94}
            roughness={0.24}
            clearcoat={0.25}
            transparent={isLidGhost}
            opacity={isLidGhost ? 0.22 : 1}
            emissive={selectedLayerId === 'ihs' ? '#475569' : '#000000'}
            emissiveIntensity={selectedLayerId === 'ihs' ? 0.22 : 0}
          />
        </mesh>

        {/* Stepped Beveled Upper Nickel-Plated Cap with Laser-Etched Markings */}
        <mesh position={[0, 0.115, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.52, 0.135, 3.52]} />
          <meshPhysicalMaterial
            map={textures.ihs}
            metalness={0.92}
            roughness={0.24}
            clearcoat={0.28}
            transparent={isLidGhost}
            opacity={isLidGhost ? 0.22 : 1}
          />
        </mesh>
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Smooth Camera Preset Controller + OrbitControls
// ---------------------------------------------------------------------------
function CameraRig({ cameraPresetId, controlsRef }) {
  const { camera } = useThree();
  const isAnimatingRef = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(5.6, 4.1, 5.6));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.2, 0));

  useEffect(() => {
    const preset = CAMERA_PRESETS.find((p) => p.id === cameraPresetId) || CAMERA_PRESETS[0];
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    isAnimatingRef.current = true;
  }, [cameraPresetId]);

  useFrame((_, delta) => {
    if (!isAnimatingRef.current) return;
    const dt = Math.min(delta, 0.05) * 5.2;
    camera.position.lerp(desiredPos.current, dt);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, dt);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.04) {
      isAnimatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={3.0}
      maxDistance={12.0}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => {
        isAnimatingRef.current = false;
      }}
    />
  );
}

export default function Microchip3DScene({
  explodeAmount,
  mode,
  workloadPct,
  cameraPresetId,
  selectedLayerId,
  selectedBlockId,
  onSelectLayer,
  onSelectBlock,
}) {
  const controlsRef = useRef(null);

  return (
    <WebGLErrorBoundary
      fallbackTitle="Allvash AV-3N Flip-Chip BGA 3D Package"
      fallbackDescription="Photorealistic 5-tier 3D semiconductor assembly with ABF substrate, MLCC capacitors, C4 bumps, BEOL copper, 3nm GAA silicon die, and brushed-nickel IHS."
    >
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [5.6, 4.1, 5.6], fov: 36 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#141619']} />
        <StudioEnvironment />

        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 10, 6]} intensity={1.8} color="#FFFFFF" castShadow />
        <directionalLight position={[-7, 5, -5]} intensity={1.1} color="#DCE6F5" />
        <pointLight position={[3.5, 2.5, -4]} intensity={0.7} color="#FDE68A" distance={14} />

        {/* Subtle Architectural Calibration Floor Grid */}
        <gridHelper args={[14, 28, '#2C313A', '#1D2026']} position={[0, -1.25, 0]} />

        <RealisticMicrochipAssembly
          explodeAmount={explodeAmount}
          mode={mode}
          workloadPct={workloadPct}
          selectedLayerId={selectedLayerId}
          selectedBlockId={selectedBlockId}
          onSelectLayer={onSelectLayer}
          onSelectBlock={onSelectBlock}
        />

        <CameraRig cameraPresetId={cameraPresetId} controlsRef={controlsRef} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
