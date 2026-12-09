export const CHIP_LAYERS = [
  {
    id: 'ihs',
    code: 'L1',
    name: 'Nickel-Plated Copper IHS & Indium TIM',
    shortName: 'IHS & TIM',
    material: 'Nickel-Plated Oxygen-Free Copper + Indium Solder TIM',
    thickness: '1.35 mm',
    role: 'Lateral Heat Spreading & Mechanical Protection',
    summary:
      'A stepped, brushed-nickel copper lid laser-etched with package telemetry (ALLVASH · AV-3N · 3NM GAA). Beneath the cap sits an indium Thermal Interface Material (TIM) pad that bridges microscopic surface gaps.',
    engineeringDetail:
      'Machined flat within ±6 µm coplanarity so external cold plates make uniform contact, spreading concentrated die hotspots across 16× the silicon footprint.',
    specs: [
      { label: 'Conductivity', value: '398 W/m·K' },
      { label: 'TIM Resistance', value: '0.11 °C/W' },
      { label: 'Coplanarity', value: '±6 µm' },
    ],
  },
  {
    id: 'feol',
    code: 'L2',
    name: 'Monolithic 3nm GAA Silicon Die (FEOL)',
    shortName: 'Silicon Die',
    material: 'Monocrystalline 3nm GAA Nanosheet Silicon',
    thickness: '0.72 mm',
    role: 'Active Transistor Logic, SRAM & Neural Execution',
    summary:
      'Front-End-of-Line (FEOL) monocrystalline wafer die etched by EUV lithography into five thermally balanced domains: P/E Compute Cores, Neural Engine, L3 SRAM Cache, High-Speed I/O PHY, and Power Gate.',
    engineeringDetail:
      'Houses 82.4 billion Gate-All-Around (GAA) nanosheet transistors. Its mirrored surface exhibits subtle thin-film diffraction iridescence under studio inspection light.',
    specs: [
      { label: 'Process Node', value: '3nm GAA' },
      { label: 'Transistors', value: '82.4B' },
      { label: 'Die Area', value: '412 mm²' },
    ],
  },
  {
    id: 'beol',
    code: 'L3',
    name: 'Copper Interconnect & RDL Stack (BEOL)',
    shortName: 'Copper BEOL',
    material: '14-Tier Dual-Damascene Copper + Low-k Dielectric',
    thickness: '14 Metal Tiers',
    role: 'Coherent 2.4 TB/s Die-to-Die & Clock Fabric',
    summary:
      'Back-End-of-Line (BEOL) ultra-dense copper routing highways and vertical micro-vias suspended in low-k dielectric insulation, carrying low-skew clock trees and high-bandwidth data packets.',
    engineeringDetail:
      'Fine lower metal layers wire adjacent nanometer logic cells while wider upper copper rails distribute clean power and 2.40 TB/s coherent mesh traffic with sub-4 ps skew.',
    specs: [
      { label: 'Metal Tiers', value: '14 Layers' },
      { label: 'Fabric BW', value: '2.40 TB/s' },
      { label: 'Clock Skew', value: '< 3.8 ps' },
    ],
  },
  {
    id: 'bumps',
    code: 'L4',
    name: 'Flip-Chip C4 Solder Micro-Bumps',
    shortName: 'C4 Micro-Bumps',
    material: 'Lead-Free SnAg Micro-Solder + Epoxy Underfill',
    thickness: '45 µm pitch',
    role: 'Direct Vertical Power & Signal Interconnect',
    summary:
      'A dense micro-scale grid of Controlled Collapse Chip Connection (C4) solder bumps directly under the silicon die, replacing perimeter wire bonds to slash parasitic inductance.',
    engineeringDetail:
      'Delivers hundreds of amps straight into the Compute Array and Neural Fabric vertically while capillary epoxy underfill absorbs thermal expansion stress.',
    specs: [
      { label: 'Bump Pitch', value: '45 µm' },
      { label: 'Array Count', value: '14,400 bumps' },
      { label: 'Inductance', value: '< 14 pH' },
    ],
  },
  {
    id: 'substrate',
    code: 'L5',
    name: 'ABF Organic Substrate, MLCC Array & BGA',
    shortName: 'ABF Substrate',
    material: '12-Layer Ajinomoto Build-up Film + Gold Pads + SMD MLCC',
    thickness: '1.10 mm',
    role: 'High-Frequency Decoupling & Board-Level BGA Bridge',
    summary:
      'Rigid multi-layer semiconductor PCB ringed by gold contact pads, copper micro-traces, fiducial alignment targets, dozens of surface-mount MLCC decoupling capacitors, and a bottom BGA solder ball array.',
    engineeringDetail:
      'Perimeter MLCC ceramic capacitors act as microscopic local charge reservoirs, suppressing nanosecond voltage droop when all compute clusters wake simultaneously.',
    specs: [
      { label: 'PCB Layers', value: '12-Layer ABF' },
      { label: 'Decoupling', value: '44× SMD MLCC' },
      { label: 'Host Interface', value: 'BGA-1936' },
    ],
  },
];

// Coordinates on the 2.95 x 2.95 monolithic silicon die (usable span -1.32 to +1.32)
export const DIE_BLOCKS = [
  {
    id: 'compute',
    code: 'BLK-01',
    name: 'Compute Array (P/E Cores)',
    shortLabel: 'Compute Cores',
    pos: [-0.62, -0.52],
    size: [1.18, 1.18],
    role: '16-Cluster Out-of-Order Scalar & Vector Execution',
    transistorDensity: '248 MTr/mm²',
    voltageMv: 840,
    baseClockGhz: 4.9,
    baseTempC: 54,
    heatFactor: 0.28,
    engineeringNote:
      'Symmetric performance and efficiency clusters with private L2 caches. Produces the highest localized thermal flux during sustained scalar workloads.',
  },
  {
    id: 'neural',
    code: 'BLK-02',
    name: 'Neural Engine Matrix',
    shortLabel: 'Neural Engine',
    pos: [0.64, -0.52],
    size: [1.1, 1.18],
    role: 'Systolic FP8 / INT8 Tensor Acceleration',
    transistorDensity: '310 MTr/mm²',
    voltageMv: 790,
    baseClockGhz: 4.4,
    baseTempC: 52,
    heatFactor: 0.25,
    engineeringNote:
      'High-density systolic matrix units paired with local SRAM scratchpads to keep tensor weights on-die and minimize off-package memory hops.',
  },
  {
    id: 'cache',
    code: 'BLK-03',
    name: 'L3 Shared SRAM Banks',
    shortLabel: 'L3 SRAM',
    pos: [-0.38, 0.62],
    size: [1.66, 0.78],
    role: '96 MB Coherent Last-Level Cache Pool',
    transistorDensity: '195 MTr/mm²',
    voltageMv: 760,
    baseClockGhz: 4.1,
    baseTempC: 44,
    heatFactor: 0.14,
    engineeringNote:
      'Sixteen interleaved 6T-SRAM bitcell banks with ultra-regular lithography striping, serving both Compute Cores and Neural Engine under 12 ns latency.',
  },
  {
    id: 'io',
    code: 'BLK-04',
    name: 'SerDes I/O & Memory PHY',
    shortLabel: 'I/O PHY',
    pos: [0.88, 0.42],
    size: [0.68, 0.36],
    role: 'Coherent PCIe & High-Bandwidth Memory Links',
    transistorDensity: '112 MTr/mm²',
    voltageMv: 900,
    baseClockGhz: 3.6,
    baseTempC: 46,
    heatFactor: 0.16,
    engineeringNote:
      'Differential SerDes transceivers with adaptive equalization bridging external HBM/LPDDR channels and multi-package optical interconnects.',
  },
  {
    id: 'power',
    code: 'BLK-05',
    name: 'Power Gate & Telemetry',
    shortLabel: 'Power Gate',
    pos: [0.88, 0.84],
    size: [0.68, 0.34],
    role: 'Autonomous DVFS & 64-Diode Thermal Sensing',
    transistorDensity: '84 MTr/mm²',
    voltageMv: 720,
    baseClockGhz: 2.4,
    baseTempC: 41,
    heatFactor: 0.12,
    engineeringNote:
      'Integrated voltage regulators adjusting per-domain frequency every 100 µs to maintain deterministic thermal headroom below Tj max.',
  },
];

export const SIMULATION_MODES = [
  {
    id: 'architecture',
    label: 'Package Architecture',
    shortLabel: 'Architecture',
    headline: '5-Tier Flip-Chip BGA Semiconductor Stack',
    summary:
      'Examines how a modern semiconductor package unites an ABF organic PCB, SMD MLCC decoupling capacitors, micro-scale C4 flip-chip bumps, copper BEOL routing, monocrystalline silicon, and a nickel-plated copper IHS.',
    whatToObserve:
      'Slide the Exploded Stack control from 0% to 100% or click any tier in the 3D viewport to inspect how mechanical, electrical, and thermal planes interlock along the vertical axis.',
    physicsNotes: [
      'Perimeter MLCC ceramic capacitors sit millimeters from the die to stabilize nanosecond current spikes.',
      'Stepped nickel-plated copper IHS distributes point-source silicon heat evenly across external cooling surfaces.',
    ],
  },
  {
    id: 'signal',
    label: 'Signal Interconnect',
    shortLabel: 'Signal Flow',
    headline: 'Multi-Tier BEOL Copper Routing & Micro-Vias',
    summary:
      'Illuminates high-frequency electromagnetic data pulses traversing the dense Back-End-of-Line (BEOL) copper mesh between Compute Cores, Neural Engine, L3 SRAM, and SerDes I/O.',
    whatToObserve:
      'Watch coherent data pulses flow along orthogonal copper rails. Adjust the Workload slider to see signal traffic velocity and fabric utilization scale up to 2.40 TB/s.',
    physicsNotes: [
      'Manhattan X/Y metal routing across alternating layers minimizes capacitive crosstalk between differential lanes.',
      'Vertical tungsten and copper micro-vias bridge nanometer transistor gates to thicker low-resistance global rails.',
    ],
  },
  {
    id: 'thermal',
    label: 'Thermal Dissipation',
    shortLabel: 'Thermal Field',
    headline: 'Silicon Junction Heat Flux & Headroom',
    summary:
      'Models localized heat generation across the five functional die domains as compute load rises from 25% Idle to 98% Peak, updating junction temperature, package wattage, and clock speed live.',
    whatToObserve:
      'Sweep the Workload slider below. Observe Compute Cores and Neural Engine transition from cool slate into amber and crimson while the IHS becomes semi-transparent to expose live die hotspots.',
    physicsNotes: [
      'Safe continuous junction limit (Tj max) is 95.0 °C; Power Gate scales domain voltage above 88 °C.',
      'Indium TIM eliminates air pockets between the silicon back-side and the nickel-plated copper spreader.',
    ],
  },
  {
    id: 'inspector',
    label: 'Die Floorplan',
    shortLabel: 'Die Floorplan',
    headline: 'Interactive 3nm GAA Die-Shot Inspector',
    summary:
      'Exposes the EUV lithography floorplan directly on the monocrystalline silicon die. Click any raised domain on the 3D chip or in the domain list to inspect its electrical and thermal profile.',
    whatToObserve:
      'The camera shifts overhead and the IHS opens cleanly so you can click directly on Compute Cores, Neural Engine, L3 SRAM, I/O PHY, or Power Gate.',
    physicsNotes: [
      'Each domain runs on an isolated voltage rail (720 mV – 900 mV) governed by fine-grained DVFS.',
      'Deep trench isolation prevents high-switching digital noise from perturbing sensitive SRAM bitcells.',
    ],
  },
];

export const CAMERA_PRESETS = [
  {
    id: 'isometric',
    label: 'Isometric',
    position: [5.6, 4.1, 5.6],
    target: [0, 0.2, 0],
    description: 'Balanced 3/4 studio angle revealing the full Flip-Chip BGA silhouette, MLCC ring, and stepped IHS.',
  },
  {
    id: 'top',
    label: 'Top Die Shot',
    position: [0.01, 6.9, 0.75],
    target: [0, 0.1, 0],
    description: 'Orthogonal overhead view calibrated for inspecting EUV die-shot lithography and thermal gradients.',
  },
  {
    id: 'cross',
    label: 'Cross-Section',
    position: [6.5, 0.95, 0.01],
    target: [0, 0.35, 0],
    description: 'Low-elevation side profile highlighting vertical layer clearances, C4 micro-bumps, and BGA solder balls.',
  },
  {
    id: 'macro',
    label: 'Macro Substrate',
    position: [3.1, 2.05, 3.1],
    target: [0.45, 0.0, 0.45],
    description: 'Close-range hardware macro focusing on SMD MLCC capacitors, gold pads, copper traces, and die bevels.',
  },
];

export function computeTelemetry(workloadPct) {
  const load = Math.max(25, Math.min(98, workloadPct));
  const norm = (load - 25) / 73;
  const tempC = 43.2 + norm * 34.6;
  const clockGhz = 3.45 + norm * 2.15;
  const powerW = 34.0 + norm * 62.5;
  const bandwidthTbs = 0.62 + norm * 1.78;
  const headroomC = 95.0 - tempC;
  const regime =
    load < 45 ? 'Idle / Low Flux' : load < 80 ? 'Nominal Compute' : 'Peak Thermal Load';
  return {
    load,
    norm,
    tempC: tempC.toFixed(1),
    clockGhz: clockGhz.toFixed(2),
    powerW: powerW.toFixed(1),
    bandwidthTbs: bandwidthTbs.toFixed(2),
    headroomC: headroomC.toFixed(1),
    regime,
  };
}
