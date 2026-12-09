import React, { useMemo, useState } from 'react';
import {
  Layers,
  Activity,
  Flame,
  Cpu,
  Camera,
  SlidersHorizontal,
  BookOpen,
} from 'lucide-react';
import Microchip3DScene from '../components/three/Microchip3DScene';
import {
  CHIP_LAYERS,
  DIE_BLOCKS,
  SIMULATION_MODES,
  CAMERA_PRESETS,
  computeTelemetry,
} from '../data/chipSimulatorData';

const MODE_ICONS = {
  architecture: Layers,
  signal: Activity,
  thermal: Flame,
  inspector: Cpu,
};

export default function ChipSimulatorPage() {
  const [mode, setMode] = useState('architecture');
  const [explodeAmount, setExplodeAmount] = useState(0.45);
  const [workloadPct, setWorkloadPct] = useState(65);
  const [cameraPresetId, setCameraPresetId] = useState('isometric');
  const [selectedLayerId, setSelectedLayerId] = useState('ihs');
  const [selectedBlockId, setSelectedBlockId] = useState('compute');

  const telemetry = useMemo(() => computeTelemetry(workloadPct), [workloadPct]);

  const activeMode =
    SIMULATION_MODES.find((m) => m.id === mode) || SIMULATION_MODES[0];
  const activeLayer =
    CHIP_LAYERS.find((l) => l.id === selectedLayerId) || CHIP_LAYERS[0];
  const activeBlock =
    DIE_BLOCKS.find((b) => b.id === selectedBlockId) || DIE_BLOCKS[0];
  const activeCamera =
    CAMERA_PRESETS.find((c) => c.id === cameraPresetId) || CAMERA_PRESETS[0];

  const activeBlockTemp = (
    activeBlock.baseTempC +
    telemetry.norm * 36 * (0.65 + activeBlock.heatFactor)
  ).toFixed(1);

  const activeBlockClock = (
    activeBlock.baseClockGhz * (0.78 + telemetry.norm * 0.28)
  ).toFixed(2);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    if (nextMode === 'inspector') {
      setSelectedLayerId('feol');
      if (explodeAmount < 0.72) setExplodeAmount(0.75);
      setCameraPresetId('top');
    } else if (nextMode === 'signal') {
      setSelectedLayerId('beol');
      if (explodeAmount < 0.62) setExplodeAmount(0.65);
    } else if (nextMode === 'thermal') {
      setSelectedLayerId('feol');
      if (explodeAmount < 0.72) setExplodeAmount(0.75);
    }
  };

  return (
    <main className="dark-surface min-h-screen bg-carbon text-cleanroom">
      {/* Top Interactive Technical Handbook Banner */}
      <section className="border-b border-carbonBorder bg-[#0F1012]">
        <div className="mx-auto flex max-w-studio flex-col justify-between gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-end">
          <div>
            <h1 className="section-h2 font-semibold text-cleanroom">
              Allvash 3D Silicon Chip Lab
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-silverMetal">
              Interactive semiconductor architecture handbook. Orbit the 5-tier Flip-Chip BGA package, separate physical planes, trace copper BEOL signal pulses, and analyze real-time junction thermal dissipation.
            </p>
          </div>

          {/* Live Tabular Telemetry Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-subcard border border-carbonBorder bg-carbonCard px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-silverMetal">
                Junction Temp
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-cleanroom tabular-nums">
                {telemetry.tempC}°C
              </p>
            </div>
            <div className="rounded-subcard border border-carbonBorder bg-carbonCard px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-silverMetal">
                Core Clock
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-cleanroom tabular-nums">
                {telemetry.clockGhz} GHz
              </p>
            </div>
            <div className="rounded-subcard border border-carbonBorder bg-carbonCard px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-silverMetal">
                Package Power
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-cleanroom tabular-nums">
                {telemetry.powerW} W
              </p>
            </div>
            <div className="rounded-subcard border border-carbonBorder bg-carbonCard px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-silverMetal">
                Fabric BW
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-cleanroom tabular-nums">
                {telemetry.bandwidthTbs} TB/s
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Stage: Roomy 3D Viewport (Left) + MakingSoftware Technical Guide (Right) */}
      <section className="mx-auto max-w-studio px-5 py-8 sm:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: 3D Stage + Camera Presets + Exploded Stack */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="relative h-[420px] w-full overflow-hidden rounded-bento border border-carbonBorder bg-[#141619] sm:h-[520px] lg:h-[600px]">
              {/* Crisp Top Annotations */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-carbonBorder bg-carbon/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cleanroom backdrop-blur-sm">
                  {activeMode.label}
                </span>
                <span className="rounded-full border border-carbonBorder bg-carbon/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-silverMetal backdrop-blur-sm tabular-nums">
                  Stack {Math.round(explodeAmount * 100)}%
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-silverMetal">
                <span>Drag to orbit · Scroll to zoom · Click any layer or die domain</span>
                <span>AV-3N · Flip-Chip BGA · 3nm GAA</span>
              </div>

              <Microchip3DScene
                explodeAmount={explodeAmount}
                mode={mode}
                workloadPct={workloadPct}
                cameraPresetId={cameraPresetId}
                selectedLayerId={selectedLayerId}
                selectedBlockId={selectedBlockId}
                onSelectLayer={setSelectedLayerId}
                onSelectBlock={(blockId) => {
                  setSelectedBlockId(blockId);
                  setMode('inspector');
                }}
              />
            </div>

            {/* Camera Presets + Inspection Guide */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 text-silverMetal" />
                  <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                    Camera Viewpoints
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CAMERA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCameraPresetId(preset.id)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                        cameraPresetId === preset.id
                          ? 'border-cleanroom bg-cleanroom text-pureblack'
                          : 'border-carbonBorder bg-carbon text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-3 border-t border-carbonBorder pt-3 text-xs leading-relaxed text-silverMetal">
                <span className="font-medium text-cleanroom">{activeCamera.label}:</span>{' '}
                {activeCamera.description}
              </p>
            </div>

            {/* Exploded Stack Separation Control */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-silverMetal" />
                  <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                    Exploded Stack Separation
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExplodeAmount(0)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      explodeAmount < 0.1
                        ? 'border-cleanroom bg-cleanroom text-pureblack'
                        : 'border-carbonBorder bg-carbon text-silverMetal hover:text-cleanroom'
                    }`}
                  >
                    Assembled
                  </button>
                  <button
                    type="button"
                    onClick={() => setExplodeAmount(1)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      explodeAmount > 0.9
                        ? 'border-cleanroom bg-cleanroom text-pureblack'
                        : 'border-carbonBorder bg-carbon text-silverMetal hover:text-cleanroom'
                    }`}
                  >
                    Exploded
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(explodeAmount * 100)}
                  onChange={(e) => setExplodeAmount(Number(e.target.value) / 100)}
                  aria-label="Exploded stack separation percentage"
                  className="silicon-slider flex-1"
                />
                <span className="w-12 text-right font-mono text-xs text-cleanroom tabular-nums">
                  {Math.round(explodeAmount * 100)}%
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-silverMetal">
                Separates all five vertical package planes—from the bottom BGA solder balls and ABF substrate with 44 SMD MLCCs, up through 324 C4 micro-bumps, BEOL copper traces, 3nm GAA silicon die, Indium TIM, and stepped nickel-plated IHS.
              </p>
            </div>
          </div>

          {/* RIGHT: Interactive Technical Guide (makingsoftware.com style) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* 1. Simulation Mode & Physics Guide */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-silverMetal" />
                <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                  Technical Guide &amp; Simulation Modes
                </h2>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2" role="tablist" aria-label="Simulation Modes">
                {SIMULATION_MODES.map((m) => {
                  const Icon = MODE_ICONS[m.id] || Layers;
                  const isActive = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleModeChange(m.id)}
                      className={`flex items-center gap-2 rounded-subcard border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-cleanroom bg-cleanroom text-pureblack'
                          : 'border-carbonBorder bg-carbon text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{m.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-subcard border border-carbonBorder bg-[#111214] p-4">
                <h3 className="font-display text-sm font-semibold text-cleanroom">
                  {activeMode.headline}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silverMetal">
                  {activeMode.summary}
                </p>
                <p className="mt-2.5 border-l-2 border-cleanroom pl-3 text-xs leading-relaxed text-cleanroom/90">
                  {activeMode.whatToObserve}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-carbonBorder pt-3 text-[11px] leading-relaxed text-silverMetal">
                  {activeMode.physicsNotes.map((note, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-mono text-cleanroom">·</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. Workload & Thermal Flux */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                  Workload &amp; Thermal Flux
                </h2>
                <span className="rounded-full border border-carbonBorder bg-carbon px-2.5 py-0.5 font-mono text-[10px] text-cleanroom tabular-nums">
                  {workloadPct}% · {telemetry.regime}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={25}
                  max={98}
                  value={workloadPct}
                  onChange={(e) => setWorkloadPct(Number(e.target.value))}
                  aria-label="Compute workload percentage"
                  className="silicon-slider flex-1"
                />
                <span className="w-10 text-right font-mono text-xs font-semibold text-cleanroom tabular-nums">
                  {workloadPct}%
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { label: 'Idle 25%', val: 25 },
                  { label: 'Nominal 65%', val: 65 },
                  { label: 'Peak 98%', val: 98 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setWorkloadPct(preset.val)}
                    className={`rounded-die border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      workloadPct === preset.val
                        ? 'border-cleanroom bg-cleanroom text-pureblack'
                        : 'border-carbonBorder bg-carbon text-silverMetal hover:text-cleanroom'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-silverMetal">
                Thermal headroom stands at{' '}
                <span className="font-mono text-cleanroom tabular-nums">
                  +{telemetry.headroomC}°C
                </span>{' '}
                below Tj max (95.0°C). Higher compute utilization accelerates BEOL copper signal pulses and intensifies thermal flux across the silicon die.
              </p>
            </div>

            {/* 3. 5-Tier Package Layer Inspector */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                Physical Package Layers (L1–L5)
              </h2>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {CHIP_LAYERS.map((layer) => {
                  const isActive = layer.id === selectedLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`rounded-subcard border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-cleanroom bg-cleanroom text-pureblack'
                          : 'border-carbonBorder bg-carbon text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                      }`}
                    >
                      <span className="mr-1.5 font-mono text-[10px] opacity-75">
                        {layer.code}
                      </span>
                      {layer.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-subcard border border-carbonBorder bg-[#111214] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-cleanroom">
                    {activeLayer.name}
                  </h3>
                  <span className="font-mono text-[10px] text-silverMetal">
                    {activeLayer.thickness}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slateMetal">
                  {activeLayer.material}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-silverMetal">
                  {activeLayer.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-cleanroom/85">
                  {activeLayer.engineeringDetail}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-carbonBorder pt-3">
                  {activeLayer.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-slateMetal">
                        {spec.label}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] font-medium text-cleanroom tabular-nums">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. 5-Domain Silicon Die Floorplan Inspector */}
            <div className="rounded-bento border border-carbonBorder bg-carbonCard p-5">
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-cleanroom">
                Active Silicon Die Domains
              </h2>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {DIE_BLOCKS.map((blk) => {
                  const isSelected = blk.id === selectedBlockId;
                  return (
                    <button
                      key={blk.id}
                      type="button"
                      onClick={() => {
                        setSelectedBlockId(blk.id);
                        setSelectedLayerId('feol');
                      }}
                      className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                        isSelected
                          ? 'border-cleanroom bg-cleanroom text-pureblack'
                          : 'border-carbonBorder bg-carbon text-silverMetal hover:border-silverMetal hover:text-cleanroom'
                      }`}
                    >
                      {blk.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-subcard border border-carbonBorder bg-[#111214] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-cleanroom">
                    {activeBlock.name}
                  </h3>
                  <span className="font-mono text-[10px] text-silverMetal">
                    {activeBlock.code}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slateMetal">
                  {activeBlock.role}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-silverMetal">
                  {activeBlock.engineeringNote}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-carbonBorder pt-3 sm:grid-cols-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase text-slateMetal">Density</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cleanroom tabular-nums">
                      {activeBlock.transistorDensity}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase text-slateMetal">Rail</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cleanroom tabular-nums">
                      {activeBlock.voltageMv} mV
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase text-slateMetal">Clock</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cleanroom tabular-nums">
                      {activeBlockClock} GHz
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase text-slateMetal">Temp</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cleanroom tabular-nums">
                      {activeBlockTemp}°C
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
