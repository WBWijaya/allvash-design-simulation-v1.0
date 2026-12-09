# Allvash 3D Silicon Chip Lab - Standalone Architecture

![Exploded 3D Flip-Chip BGA Stack](../../docs/screenshots/chip-lab-exploded.png)

Standalone technical documentation and direct entry point for the **Allvash AV-3N 3D Silicon Chip Lab** (`Flip-Chip BGA · 3nm GAA`).

While the main Allvash website (`/` via `index.html`) integrates both the editorial brand showcase and the 3D simulator, this repository exposes a dedicated **multi-page Vite entry** so the 3D semiconductor simulation can be opened, shared, embedded, or tested independently.

---

## Standalone Access Entry

| Route / File | Purpose | Notes |
| :--- | :--- | :--- |
| **`/simulation.html`** | Standalone web entry | Directly boots `ChipSimulatorPage` in dark studio mode with a minimal back-link to `/` |
| **`src/simulation-main.jsx`** | Standalone React entry point | Mounts `StandaloneSimulationApp` (`useSmoothScroll` + `MotionConfig` + `ChipSimulatorPage`) into `#simulation-root` |
| **`src/pages/ChipSimulatorPage.jsx`** | Interactive technical handbook UI | Split-stage 3D viewport + live telemetry + Technical Guide panels |
| **`src/components/three/Microchip3DScene.jsx`** | WebGL / Three.js 3D hardware scene | 5-tier Flip-Chip BGA assembly, PBR environment, and procedural textures |
| **`src/data/chipSimulatorData.js`** | Physical & electrical model | Layer specs (`L1-L5`), 5 die domains (`BLK-01`-`BLK-05`), modes, camera presets, and telemetry formula |

### Launch Standalone Locally

```bash
# Development server directly opening the standalone simulation
npm run dev:simulation
# -> http://localhost:5173/simulation.html

# Or build both main and standalone bundles
npm run build
# Outputs dist/index.html and dist/simulation.html

# Preview production standalone route
npm run preview
# -> http://localhost:4173/simulation.html
```

---

## 3D Rendering & Hardware Pipeline (`Microchip3DScene.jsx`)

- **Studio PBR Environment:** Uses `THREE.PMREMGenerator` paired with `RoomEnvironment` (`three/examples/jsm/environments/RoomEnvironment.js`, `environmentIntensity = 0.9`) for realistic metallic, silicon, and solder specular reflections.
- **Resilient WebGL Boundary:** Wrapped in `WebGLErrorBoundary.jsx` with structured fallback state (`Allvash AV-3N Flip-Chip BGA 3D Package`).
- **Four Procedural `1024×1024` `CanvasTexture` Generators:**
  1. `createSubstrateTexture()` - 12-layer ABF organic substrate base (`#0E241E`), woven fiberglass micro-grid, copper fan-out traces, perimeter gold pads, alignment fiducials, Pin-1 triangle, and `ALLVASH ABF-12L REV.4B` silkscreen.
  2. `createDieLithographyTexture()` - EUV silicon die-shot floorplan with macro cells and regular SRAM lithography striping.
  3. `createBeolTexture()` - High-density Back-End-of-Line copper routing mesh and vertical micro-via grid.
  4. `createIhsTexture()` - Brushed-nickel copper heat spreader surface with laser-etched `ALLVASH · AV-3N · 3NM GAA` telemetry and 2D DataMatrix.
- **Instanced & Multi-Part 3D Geometry:**
  - `SmdMlccArray`: **44** 3D surface-mount MLCC decoupling capacitors (`11` per side) with ceramic bodies and metallic end terminals.
  - `BgaSolderBallGrid`: **256** (`16×16`) bottom BGA solder balls (`BGA-1936` host interface model).
  - `C4MicroBumpArray`: **324** (`18×18`) rendered Flip-Chip C4 micro-bumps representing a `14,400`-bump array, seated inside a capillary epoxy underfill collar.
  - `BeolSignalPulses`: **18** animated 3D signal spheres traveling across **6** Manhattan X/Y routing paths, velocity-scaled by `workloadPct`.

---

## 5-Tier Flip-Chip BGA Stack (`L1-L5`)

| Tier | Code | Component | Thickness / Pitch | Key Parameters |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `L1` | **Nickel-Plated Copper IHS & Indium TIM** | `1.35 mm` | `398 W/m·K` conductivity · `0.11 °C/W` TIM resistance · `±6 µm` coplanarity |
| **2** | `L2` | **Monolithic 3nm GAA Silicon Die (FEOL)** | `0.72 mm` | `3nm GAA` process · `82.4B` transistors · `412 mm²` area |
| **3** | `L3` | **Copper Interconnect & RDL Stack (BEOL)** | `14 Metal Tiers` | `2.40 TB/s` fabric bandwidth · `< 3.8 ps` clock skew |
| **4** | `L4` | **Flip-Chip C4 Solder Micro-Bumps** | `45 µm` pitch | `14,400 bumps` nominal · `< 14 pH` inductance |
| **5** | `L5` | **ABF Organic Substrate, MLCC Array & BGA** | `1.10 mm` | `12-Layer ABF` · `44× SMD MLCC` · `BGA-1936` |

---

## Monolithic Silicon Die Domains (`BLK-01` - `BLK-05`)

Clicking any domain directly on the 3D silicon die (or in the domain selector) switches to **Die Floorplan** mode and displays live electrical and thermal telemetry:

| Code | Domain | Role | Density | Rail | Base Clock | Base Temp |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BLK-01` | **Compute Array (P/E Cores)** | 16-Cluster Out-of-Order Scalar & Vector Execution | `248 MTr/mm²` | `840 mV` | `4.9 GHz` | `54 °C` |
| `BLK-02` | **Neural Engine Matrix** | Systolic FP8 / INT8 Tensor Acceleration | `310 MTr/mm²` | `790 mV` | `4.4 GHz` | `52 °C` |
| `BLK-03` | **L3 Shared SRAM Banks** | 96 MB Coherent Last-Level Cache Pool | `195 MTr/mm²` | `760 mV` | `4.1 GHz` | `44 °C` |
| `BLK-04` | **SerDes I/O & Memory PHY** | Coherent PCIe & High-Bandwidth Memory Links | `112 MTr/mm²` | `900 mV` | `3.6 GHz` | `46 °C` |
| `BLK-05` | **Power Gate & Telemetry** | Autonomous DVFS & 64-Diode Thermal Sensing | `84 MTr/mm²` | `720 mV` | `2.4 GHz` | `41 °C` |

---

## Simulation Controls & Live Telemetry Model

- **4 Simulation Modes:**
  1. `Package Architecture` - Full mechanical, electrical, and thermal stack inspection.
  2. `Signal Interconnect` - Highlights BEOL copper fabric and animates 18 coherent signal pulses.
  3. `Thermal Dissipation` - Renders dynamic thermal flux across die blocks and turns the IHS semi-transparent to reveal hotspots.
  4. `Die Floorplan` - Shifts to the overhead `Top Die Shot` preset and opens the IHS for direct die-block selection.
- **4 Camera Presets:** `Isometric`, `Top Die Shot`, `Cross-Section`, `Macro Substrate` + full `OrbitControls`.
- **Exploded Stack Separation:** `0%-100%` continuous slider + `Assembled` (`0%`) / `Exploded` (`100%`) presets.
- **Workload & Thermal Flux (`computeTelemetry`):** `25%-98%` continuous slider (`Idle 25%`, `Nominal 65%`, `Peak 98%`) computing live **Junction Temp** (`43.2°C - 77.8°C`), **Core Clock** (`3.45 - 5.60 GHz`), **Package Power** (`34.0 - 96.5 W`), **Fabric BW** (`0.62 - 2.40 TB/s`), and thermal headroom below `Tj max` (`95.0°C`).
