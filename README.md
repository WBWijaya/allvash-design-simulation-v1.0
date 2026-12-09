# Allvash — Design Simulation Architecture

![React](https://img.shields.io/badge/React-18.3.1-141414?style=flat-square&logo=react&logoColor=F4F4F2)
![Vite](https://img.shields.io/badge/Vite-6.0.7-141414?style=flat-square&logo=vite&logoColor=F4F4F2)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-141414?style=flat-square&logo=tailwindcss&logoColor=F4F4F2)
![Three.js](https://img.shields.io/badge/Three.js-0.170.0-141414?style=flat-square&logo=threedotjs&logoColor=F4F4F2)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-8.18.0-141414?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-3.15.1-141414?style=flat-square)
![Lenis](https://img.shields.io/badge/Lenis-1.3.30-141414?style=flat-square)

Editorial semiconductor brand showcase and interactive 3D Flip-Chip BGA silicon architecture simulator for **Allvash** (`AV-3N`). Built around a cleanroom-monochrome design system (`#F4F4F2` Cleanroom White, `#141414` Carbon Black, `#D9D9D7` Silicon Gray), smooth scroll choreography, and physically based WebGL hardware inspection.

---

## Dual Access Architecture (Integrated Site + Standalone 3D Simulation)

This repository uses a **multi-page Vite build** (`vite.config.js`) so the full brand showcase remains unified while the 3D simulator also has a direct standalone entry and dedicated technical documentation:

| Access Path | Entry File | What It Serves | Documentation |
| :--- | :--- | :--- | :--- |
| **Full Website** (`/`) | `index.html` → `src/main.jsx` | Unified Brand Showcase (`HeroSection`, `LogoAnatomy`, `BrandArchiveGallery`) + integrated `3D Chip Lab` navigation | This README |
| **Standalone 3D Simulation** (`/simulation.html`) | `simulation.html` → `src/simulation-main.jsx` | Direct standalone launch of the **Allvash 3D Silicon Chip Lab** with minimal back-link to `/` | [`simulations/3d-chip-lab/README.md`](simulations/3d-chip-lab/README.md) |

---

## Visual Preview

### Editorial Hero & Scroll Choreography
![Allvash Hero Preview](docs/screenshots/hero-preview.png)

### Interactive Logo Anatomy & Specimen Views
![Allvash Logo Anatomy](docs/screenshots/logo-anatomy.png)

### 3D Silicon Chip Lab (Exploded Flip-Chip BGA Stack)
![Allvash 3D Silicon Chip Lab Exploded](docs/screenshots/chip-lab-exploded.png)

---

## Overview & Key Features

- **Editorial Brand Showcase (`BrandShowcasePage`)**
  - Unified sticky navigation (`Navbar.jsx`) with active section tracking across `Overview`, `Identity`, `Showcase`, and `3D Chip Lab`, plus a responsive mobile drawer.
  - Scroll-progress indicator (`ScrollProgress.jsx`) and smooth scrolling powered by **Lenis** synchronized with **GSAP ScrollTrigger** (`useSmoothScroll.js`).
  - Masked line-by-line hero display entrance, scroll-linked zoom on the primary cleanroom macro visual, and counter-parallax floating inset plate (`HeroSection.jsx`).
- **Interactive Logo Anatomy (`LogoAnatomy`)**
  - Interactive geometric breakdown mapped over the official `allvash-logo-transparent.png` symbol with three precision callouts: **Parallel Offset Stroke** (`0.25X Gap Clearance`), **Rounded A-Frame Chevron** (`1.0X Structural Spine`), and **Open Circular Node** (`Negative-Space Coupling`).
  - Built-in specimen switcher for **Live Geometry**, **Logo Rationale**, and **Hand Sketches**.
- **Curated 11-Board Editorial Showcase & Lightbox (`BrandArchiveGallery`)**
  - Dual-direction horizontal scroll drift strips paired with a locked 12-column asymmetric bento grid (`7+5`, `4+4+4`, `5+7`, `6+6`, `6+6`) featuring scroll zoom and vertical counter-parallax.
  - Full-screen Cleanroom Lightbox with thumbnail navigation and keyboard support (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Dedicated 3D Silicon Chip Lab (`ChipSimulatorPage` & `Microchip3DScene`)**
  - Accessible both inside the main site and standalone at `/simulation.html` ([technical guide](simulations/3d-chip-lab/README.md)).
  - Physically based WebGL rendering using `PMREMGenerator` + `RoomEnvironment` studio reflections, `WebGLErrorBoundary` fallback handling, and four procedural `1024×1024` `CanvasTexture` generators for substrate, EUV die lithography, BEOL copper routing, and laser-etched IHS markings.

---

## 3D Silicon Chip Lab Architecture

The `Allvash 3D Silicon Chip Lab` models a 5-tier **Flip-Chip BGA (`AV-3N`, 3nm GAA)** semiconductor package (`src/data/chipSimulatorData.js` & `src/components/three/Microchip3DScene.jsx`). For full implementation details, see [`simulations/3d-chip-lab/README.md`](simulations/3d-chip-lab/README.md).

### 5-Tier Physical Package Stack (`L1–L5`)

| Tier | Layer Name | Thickness / Pitch | Material & Hardware Implementation | Key Specifications |
| :--- | :--- | :--- | :--- | :--- |
| **L1** | **Nickel-Plated Copper IHS & Indium TIM** | `1.35 mm` | Stepped brushed-nickel copper lid with Indium TIM pad and procedural laser-etched telemetry (`ALLVASH · AV-3N · 3NM GAA`) | `398 W/m·K` conductivity · `0.11 °C/W` TIM · `±6 µm` coplanarity |
| **L2** | **Monolithic 3nm GAA Silicon Die (FEOL)** | `0.72 mm` | Monocrystalline silicon with procedural EUV die-shot lithography, thin-film iridescence, and 5 clickable die domains (`BLK-01`–`BLK-05`) | `3nm GAA` · `82.4B` transistors · `412 mm²` die area |
| **L3** | **Copper Interconnect & RDL Stack (BEOL)** | `14 Metal Tiers` | 14-tier dual-damascene copper Manhattan rails, vertical micro-vias, and 18 animated 3D signal pulses along 6 routing paths | `2.40 TB/s` fabric BW · `< 3.8 ps` clock skew |
| **L4** | **Flip-Chip C4 Solder Micro-Bumps** | `45 µm` pitch | Instanced 3D micro-bump array (`324` rendered `18×18` micro-bumps representing a `14,400`-bump array) + capillary epoxy underfill collar | `14,400 bumps` · `< 14 pH` inductance |
| **L5** | **ABF Organic Substrate, MLCC Array & BGA** | `1.10 mm` | 12-layer ABF PCB with copper fan-out traces, gold pads, fiducials, `44×` 3D SMD MLCC decoupling capacitors, and `256` (`16×16`) bottom BGA solder balls | `12-Layer ABF` · `44× SMD MLCC` · `BGA-1936` |

### Interactive Controls & Telemetry

- **4 Simulation Modes:** `Package Architecture`, `Signal Interconnect`, `Thermal Dissipation`, and `Die Floorplan` (inspecting **Compute Array**, **Neural Engine Matrix**, **L3 Shared SRAM Banks**, **SerDes I/O & Memory PHY**, and **Power Gate & Telemetry**).
- **4 Camera Presets:** `Isometric`, `Top Die Shot`, `Cross-Section`, and `Macro Substrate` (plus `OrbitControls`).
- **Exploded Stack Separation:** Continuous `0%–100%` slider with `Assembled` (`0%`) and `Exploded` (`100%`) quick toggles.
- **Workload & Thermal Flux:** Continuous `25%–98%` slider with `Idle 25%`, `Nominal 65%`, and `Peak 98%` presets computing live **Junction Temp (`°C`)**, **Core Clock (`GHz`)**, **Package Power (`W`)**, **Fabric BW (`TB/s`)**, and **Thermal Headroom** below `Tj max` (`95.0°C`).

---

## Tech Stack

Exact dependency versions from `package.json`:

| Category | Package | Version | Role |
| :--- | :--- | :--- | :--- |
| **UI Framework** | `react` / `react-dom` | `^18.3.1` | Component architecture and SPA/multi-entry rendering |
| **Build Tool** | `vite` / `@vitejs/plugin-react` | `^6.0.7` / `^4.3.4` | Multi-page bundling (`index.html` + `simulation.html`) |
| **Styling** | `tailwindcss` / `postcss` / `autoprefixer` | `^3.4.17` / `^8.4.49` / `^10.4.20` | Utility styling and custom studio tokens (`Poppins`, `Inter`, `JetBrains Mono`) |
| **3D Engine** | `three` | `^0.170.0` | WebGL rendering, `PMREMGenerator`, `RoomEnvironment`, procedural `CanvasTexture` |
| **React 3D** | `@react-three/fiber` / `@react-three/drei` | `^8.18.0` / `^9.122.0` | Declarative 3D scene graph and `OrbitControls` |
| **Scroll & Motion** | `gsap` / `lenis` / `framer-motion` | `^3.15.1` / `^1.3.30` / `^11.15.0` | Scrubbed ScrollTrigger choreography, smooth wheel scrolling, motion primitives |
| **Icons** | `lucide-react` | `^0.469.0` | Clean technical UI icons |

---

## Project Structure

```text
allvash-web/
├── docs/
│   └── screenshots/
│       ├── chip-lab-exploded.png
│       ├── hero-preview.png
│       └── logo-anatomy.png
├── public/
│   └── assets/
│       ├── archive/                         # 11 curated editorial showcase boards (#01–#22)
│       │   ├── 01-antistatic-foil-packaging.jpeg
│       │   ├── 02-wordmark-grid-allv.jpeg
│       │   ├── 03-wordmark-grid-ash.jpeg
│       │   ├── 09-cleanroom-precision-split.jpeg
│       │   ├── 12-brand-identity-poster-b.jpeg
│       │   ├── 13-always-on-showcase.jpeg
│       │   ├── 14-moodboard-hand-sketches.jpeg
│       │   ├── 15-logo-rationale-anatomy.jpeg
│       │   ├── 17-ios-hardware-presence.jpeg
│       │   ├── 20-bento-brand-system-b.jpeg
│       │   └── 22-cleanroom-silicon-macro.jpeg
│       └── brand/
│           ├── allvash-logo-solid.png
│           └── allvash-logo-transparent.png
├── simulations/
│   └── 3d-chip-lab/
│       └── README.md                        # Standalone 3D Chip Lab technical architecture docs
├── src/
│   ├── components/
│   │   ├── brand/
│   │   │   ├── BrandArchiveGallery.jsx      # Drift strips, 12-col bento grid & Lightbox
│   │   │   ├── HeroSection.jsx              # Editorial hero & scroll-linked zoom/parallax
│   │   │   └── LogoAnatomy.jsx              # Interactive 3-part symbol anatomy & tabs
│   │   ├── layout/
│   │   │   ├── Footer.jsx                   # Minimalist footer ("Many Cores. Shared Purpose.")
│   │   │   ├── Navbar.jsx                   # Single consistent header & mobile drawer
│   │   │   └── ScrollProgress.jsx           # Top scroll progress indicator
│   │   └── three/
│   │       ├── Microchip3DScene.jsx         # 5-tier Flip-Chip BGA 3D scene & PBR textures
│   │       └── WebGLErrorBoundary.jsx       # Resilient WebGL fallback boundary
│   ├── data/
│   │   ├── brandData.js                     # Brand identity, anatomy parts & 11 showcase boards
│   │   └── chipSimulatorData.js             # L1–L5 stack, die blocks, modes, presets & telemetry
│   ├── hooks/
│   │   └── useSmoothScroll.js               # Lenis + GSAP ScrollTrigger integration
│   ├── pages/
│   │   ├── BrandShowcasePage.jsx            # Main editorial showcase page
│   │   └── ChipSimulatorPage.jsx            # Interactive 3D Silicon Chip Lab page
│   ├── styles/
│   │   ├── index.css                        # Tailwind base, typography & slider styling
│   │   └── tokens.css                       # Cleanroom & Carbon design system variables
│   ├── App.jsx                              # Full-site page/section state controller
│   ├── main.jsx                             # Full-site entry point (index.html)
│   └── simulation-main.jsx                  # Standalone 3D simulation entry point (simulation.html)
├── .gitignore
├── index.html                               # Main entry (Full Brand Site + 3D Lab)
├── simulation.html                          # Standalone 3D Silicon Chip Lab entry
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js                           # Multi-page Rollup input configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18.x` (LTS recommended)
- **npm** `>= 9.x`

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/WBWijaya/allvash-design-simulation.git
   cd allvash-design-simulation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the full website** (`http://localhost:5173/`):
   ```bash
   npm run dev
   ```

4. **Run the standalone 3D simulation directly** (`http://localhost:5173/simulation.html`):
   ```bash
   npm run dev:simulation
   ```

5. **Build both entries (`dist/index.html` and `dist/simulation.html`) for production:**
   ```bash
   npm run build
   ```

6. **Preview the production build locally** (`/` and `/simulation.html` on port `4173`):
   ```bash
   npm run preview
   ```
