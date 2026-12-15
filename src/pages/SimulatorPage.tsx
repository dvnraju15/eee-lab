import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Trash2,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Cable,
  Plus,
  RotateCw,
  StepForward,
} from 'lucide-react';
import {
  CIRCUIT_PRESETS,
  CircuitSimulationResult,
  createInitialTransientState,
  getComponentPins,
  LedColor,
  SimComponent,
  SimComponentType,
  SimWire,
  solveDCCircuit,
  TransientState,
} from '../utils/circuitEngine';
import { getComponentTypeName, RealCircuitComponentSvg } from '../components/RealCircuitComponentSvg';

const PALETTE: { type: SimComponentType; label: string; defaultVal: number; unit: string }[] = [
  { type: 'dc-source', label: 'DC Power Supply', defaultVal: 9, unit: 'V' },
  { type: 'resistor', label: 'Resistor', defaultVal: 220, unit: 'Ω' },
  { type: 'capacitor', label: 'Capacitor', defaultVal: 470, unit: 'µF' },
  { type: 'inductor', label: 'Inductor', defaultVal: 500, unit: 'mH' },
  { type: 'diode', label: '1N4007 Diode', defaultVal: 0.7, unit: 'Vf' },
  { type: 'led', label: 'LED', defaultVal: 1.9, unit: 'Vf' },
  { type: 'lamp', label: 'Filament Lamp', defaultVal: 100, unit: 'Ω' },
  { type: 'npn-bjt', label: 'NPN Transistor', defaultVal: 100, unit: 'β' },
  { type: 'switch', label: 'Knife Switch', defaultVal: 1, unit: 'ON/OFF' },
  { type: 'ammeter', label: 'Digital Ammeter', defaultVal: 0, unit: 'mA' },
  { type: 'voltmeter', label: 'Digital Voltmeter', defaultVal: 0, unit: 'V' },
  { type: 'ground', label: 'Ground (0 V)', defaultVal: 0, unit: 'GND' },
];

interface ScopeSample {
  t: number;
  v: number;
  ma: number;
}

export const SimulatorPage: React.FC = () => {
  const [components, setComponents] = useState<SimComponent[]>(() =>
    CIRCUIT_PRESETS[0].components.map((c) => ({ ...c })),
  );
  const [wires, setWires] = useState<SimWire[]>(() =>
    CIRCUIT_PRESETS[0].wires.map((w) => ({ ...w })),
  );
  const [viewMode, setViewMode] = useState<'physical' | 'schematic'>('physical');
  const [isRunning, setIsRunning] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(CIRCUIT_PRESETS[0].components[3].id); // C1 capacitor initially scoped
  const [wireStart, setWireStart] = useState<{ compId: string; pin: 0 | 1 | 2 } | null>(null);
  const [placingType, setPlacingType] = useState<SimComponentType | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const transientRef = useRef<TransientState>(createInitialTransientState());
  const [simResult, setSimResult] = useState<CircuitSimulationResult>(() =>
    solveDCCircuit(CIRCUIT_PRESETS[0].components, CIRCUIT_PRESETS[0].wires, transientRef.current, 0.025),
  );
  const [scopeSamples, setScopeSamples] = useState<ScopeSample[]>([]);
  const [flowPhase, setFlowPhase] = useState(0);

  const selectedComp = components.find((c) => c.id === selectedId) || null;

  const latestRef = useRef({ components, wires, selectedId });
  latestRef.current = { components, wires, selectedId };

  const stepSimulation = (dt = 0.025) => {
    const { components: curComps, wires: curWires, selectedId: curSel } = latestRef.current;
    const res = solveDCCircuit(curComps, curWires, transientRef.current, dt);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
    setFlowPhase((p) => (p + 2.5) % 28);

    if (res.ok && curSel) {
      const compRes = res.componentResults.find((r) => r.id === curSel);
      if (compRes) {
        setScopeSamples((prev) => [
          ...prev.slice(-79),
          { t: res.timeSec, v: compRes.voltageDrop, ma: compRes.currentAmps * 1000 },
        ]);
      }
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      stepSimulation(0.025);
    }, 65);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const loadPreset = (presetId: string) => {
    const found = CIRCUIT_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    const clonedComps = found.components.map((c) => ({ ...c }));
    const clonedWires = found.wires.map((w) => ({ ...w }));
    transientRef.current = createInitialTransientState();
    setComponents(clonedComps);
    setWires(clonedWires);
    const preferredScope =
      clonedComps.find((c) => c.type === 'capacitor' || c.type === 'inductor' || c.type === 'led' || c.type === 'lamp')?.id ||
      clonedComps[0]?.id ||
      null;
    setSelectedId(preferredScope);
    setScopeSamples([]);
    setWireStart(null);
    setPlacingType(null);
    const res = solveDCCircuit(clonedComps, clonedWires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
    setIsRunning(true);
  };

  const resetSimulationTime = () => {
    transientRef.current = createInitialTransientState();
    setScopeSamples([]);
    const res = solveDCCircuit(components, wires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  const clearWorkspace = () => {
    setIsRunning(false);
    transientRef.current = createInitialTransientState();
    setComponents([]);
    setWires([]);
    setSelectedId(null);
    setWireStart(null);
    setScopeSamples([]);
    setSimResult(
      solveDCCircuit([], [], transientRef.current, 0.025),
    );
  };

  const handleToggleSwitch = (compId: string) => {
    const nextComps = components.map((c) =>
      c.id === compId ? { ...c, value: c.value >= 0.5 ? 0 : 1 } : c,
    );
    setComponents(nextComps);
    const res = solveDCCircuit(nextComps, wires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!placingType) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 760 / rect.width;
    const scaleY = 380 / rect.height;
    const rawX = (e.clientX - rect.left) * scaleX;
    const rawY = (e.clientY - rect.top) * scaleY;
    const snapX = Math.max(60, Math.min(700, Math.round(rawX / 20) * 20));
    const snapY = Math.max(50, Math.min(330, Math.round(rawY / 20) * 20));

    const meta = PALETTE.find((p) => p.type === placingType)!;
    const count = components.filter((c) => c.type === placingType).length + 1;
    const prefix =
      placingType === 'dc-source' ? 'V' :
      placingType === 'resistor' ? 'R' :
      placingType === 'capacitor' ? 'C' :
      placingType === 'inductor' ? 'L' :
      placingType === 'diode' ? 'D' :
      placingType === 'led' ? 'LED' :
      placingType === 'lamp' ? 'LAMP' :
      placingType === 'npn-bjt' ? 'Q' :
      placingType === 'switch' ? 'SW' :
      placingType === 'ammeter' ? 'AM' :
      placingType === 'voltmeter' ? 'VM' : 'GND';

    const newComp: SimComponent = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: placingType,
      label: `${prefix}${count}`,
      x: snapX,
      y: snapY,
      rotation: 0,
      value: meta.defaultVal,
      ...(placingType === 'led' ? { ledColor: 'red' as LedColor } : {}),
    };

    const nextComps = [...components, newComp];
    setComponents(nextComps);
    setSelectedId(newComp.id);
    setPlacingType(null);
    const res = solveDCCircuit(nextComps, wires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggingId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 760 / rect.width;
    const scaleY = 380 / rect.height;
    const snapX = Math.max(60, Math.min(700, Math.round(((e.clientX - rect.left) * scaleX) / 20) * 20));
    const snapY = Math.max(50, Math.min(330, Math.round(((e.clientY - rect.top) * scaleY) / 20) * 20));
    setComponents((prev) =>
      prev.map((c) => (c.id === draggingId ? { ...c, x: snapX, y: snapY } : c)),
    );
  };

  const handlePinClick = (e: React.MouseEvent, compId: string, pin: 0 | 1 | 2) => {
    e.stopPropagation();
    if (!wireStart) {
      setWireStart({ compId, pin });
      return;
    }
    if (wireStart.compId === compId && wireStart.pin === pin) {
      setWireStart(null);
      return;
    }
    const duplicate = wires.some(
      (w) =>
        (w.fromCompId === wireStart.compId && w.fromPin === wireStart.pin && w.toCompId === compId && w.toPin === pin) ||
        (w.toCompId === wireStart.compId && w.toPin === wireStart.pin && w.fromCompId === compId && w.fromPin === pin),
    );
    if (!duplicate) {
      const nextWires = [
        ...wires,
        {
          id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          fromCompId: wireStart.compId,
          fromPin: wireStart.pin,
          toCompId: compId,
          toPin: pin,
        },
      ];
      setWires(nextWires);
      const res = solveDCCircuit(components, nextWires, transientRef.current, 0.025);
      transientRef.current = res.nextTransientState;
      setSimResult(res);
    }
    setWireStart(null);
  };

  const rotateSelected = () => {
    if (!selectedId) return;
    setComponents((prev) =>
      prev.map((c) =>
        c.id === selectedId
          ? { ...c, rotation: (((c.rotation || 0) + 90) % 360) as 0 | 90 | 180 | 270 }
          : c,
      ),
    );
  };

  const updateSelected = (patch: Partial<SimComponent>) => {
    if (!selectedId) return;
    const nextComps = components.map((c) => (c.id === selectedId ? { ...c, ...patch } : c));
    setComponents(nextComps);
    const res = solveDCCircuit(nextComps, wires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    const nextComps = components.filter((c) => c.id !== selectedId);
    const nextWires = wires.filter((w) => w.fromCompId !== selectedId && w.toCompId !== selectedId);
    setComponents(nextComps);
    setWires(nextWires);
    setSelectedId(null);
    setScopeSamples([]);
    const res = solveDCCircuit(nextComps, nextWires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  const removeWire = (wireId: string) => {
    const nextWires = wires.filter((w) => w.id !== wireId);
    setWires(nextWires);
    const res = solveDCCircuit(components, nextWires, transientRef.current, 0.025);
    transientRef.current = res.nextTransientState;
    setSimResult(res);
  };

  // Scope chart normalization
  const maxAbsV = Math.max(5, ...scopeSamples.map((s) => Math.abs(s.v)));
  const maxAbsMa = Math.max(10, ...scopeSamples.map((s) => Math.abs(s.ma)));
  const vPoints = scopeSamples
    .map((s, idx) => {
      const x = 20 + (idx / Math.max(1, scopeSamples.length - 1)) * 560;
      const y = 60 - (s.v / maxAbsV) * 44;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const maPoints = scopeSamples
    .map((s, idx) => {
      const x = 20 + (idx / Math.max(1, scopeSamples.length - 1)) * 560;
      const y = 60 - (s.ma / maxAbsMa) * 44;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">
            Real-Time Transient MNA Engine · Physical Lab Hardware & IEC Schematics
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">Interactive Circuit Workbench</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Build real circuits with color-coded resistors, capacitors, inductors, 1N4007 diodes, glowing LEDs, lamps, NPN transistors, and live multimeters. Click switches directly on the board to flip them live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Physical vs Schematic Toggle */}
          <div className="flex gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('physical')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                viewMode === 'physical' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Physical Parts
            </button>
            <button
              type="button"
              onClick={() => setViewMode('schematic')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                viewMode === 'schematic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              IEC Schematic
            </button>
          </div>

          <select
            aria-label="Load starter circuit"
            onChange={(e) => {
              if (e.target.value) loadPreset(e.target.value);
            }}
            defaultValue={CIRCUIT_PRESETS[0].id}
            className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer"
          >
            {CIRCUIT_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                Lab: {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setIsRunning((r) => !r)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              isRunning ? 'bg-[#09142B] text-white' : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pause' : 'Run Live'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              stepSimulation(0.025);
            }}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={resetSimulationTime}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset t=0</span>
          </button>

          <button
            type="button"
            onClick={clearWorkspace}
            className="px-3 py-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer whitespace-nowrap"
          >
            Clear Board
          </button>
        </div>
      </div>

      {/* Main 3-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Component Library */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Real Components</h2>
            <p className="text-xs text-slate-500 mt-0.5">Select a part, then click the board to place it.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[340px] overflow-y-auto pr-1">
            {PALETTE.map((item) => {
              const active = placingType === item.type;
              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setPlacingType(active ? null : item.type)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className={`font-mono text-[10px] shrink-0 ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                    {item.unit}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Cable className="w-3.5 h-3.5 text-blue-700" />
              <span>Bench Controls</span>
            </div>
            <p>• Click any blue pin dot to wire two terminals.</p>
            <p>• Click a Knife Switch directly to toggle ON/OFF.</p>
            <p>• Click a wire to delete it; drag parts to arrange.</p>
          </div>
        </div>

        {/* Interactive Circuit Board Canvas */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#09142B] border border-slate-800 rounded-xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-800 text-xs text-slate-300">
              <span>
                {placingType
                  ? `Click anywhere on grid to place ${PALETTE.find((p) => p.type === placingType)?.label}`
                  : wireStart
                    ? 'Click destination terminal pin to connect wire'
                    : `${components.length} parts · ${wires.length} wires · t = ${simResult.timeSec.toFixed(2)} s`}
              </span>
              {wireStart && (
                <button type="button" onClick={() => setWireStart(null)} className="text-sky-300 hover:underline cursor-pointer">
                  Cancel Wire
                </button>
              )}
            </div>

            <svg
              viewBox="0 0 760 380"
              className={`w-full h-[380px] select-none ${placingType ? 'cursor-crosshair' : 'cursor-default'}`}
              onClick={handleSvgClick}
              onMouseMove={handleSvgMouseMove}
              onMouseUp={() => setDraggingId(null)}
              onMouseLeave={() => setDraggingId(null)}
            >
              <defs>
                <pattern id="pcb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.09)" strokeWidth="1" />
                  <circle cx="0" cy="0" r="0.8" fill="rgba(148,163,184,0.18)" />
                </pattern>
              </defs>
              <rect width="760" height="380" fill="url(#pcb-grid)" />

              {/* Orthogonal Wires + Animated Real Current Flow */}
              {wires.map((w) => {
                const c1 = components.find((c) => c.id === w.fromCompId);
                const c2 = components.find((c) => c.id === w.toCompId);
                if (!c1 || !c2) return null;
                const p1 = getComponentPins(c1).find((p) => p.pin === w.fromPin);
                const p2 = getComponentPins(c2).find((p) => p.pin === w.toPin);
                if (!p1 || !p2) return null;

                const midX = Math.round((p1.x + p2.x) / 2);
                const pathD = `M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${p2.y} L ${p2.x} ${p2.y}`;

                const wireI = simResult.ok ? (simResult.wireCurrents[w.id] ?? 0) : 0;
                const hasCurrent = Math.abs(wireI) > 0.0005;
                const flowSign = wireI >= 0 ? -1 : 1;

                return (
                  <g
                    key={w.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeWire(w.id);
                    }}
                    className="cursor-pointer group"
                  >
                    <path d={pathD} fill="none" stroke="transparent" strokeWidth="14" />
                    <path
                      d={pathD}
                      fill="none"
                      stroke={hasCurrent ? '#1D4ED8' : '#334155'}
                      strokeWidth="3"
                      strokeLinejoin="round"
                      className="group-hover:stroke-red-500 transition-colors"
                    />
                    {hasCurrent && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#FBBF24"
                        strokeWidth="2.4"
                        strokeDasharray="3 11"
                        strokeDashoffset={flowSign * flowPhase}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                  </g>
                );
              })}

              {/* Real Components */}
              {components.map((c) => {
                const compResult = simResult.ok
                  ? simResult.componentResults.find((r) => r.id === c.id)
                  : undefined;
                const pins = getComponentPins(c);

                return (
                  <g
                    key={c.id}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      if (selectedId !== c.id) {
                        setSelectedId(c.id);
                        setScopeSamples([]);
                      }
                      setDraggingId(c.id);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <RealCircuitComponentSvg
                      comp={c}
                      viewMode={viewMode}
                      isSelected={c.id === selectedId}
                      result={compResult}
                      onToggleSwitch={handleToggleSwitch}
                    />

                    {pins.map((p) => {
                      const isWiringHere = wireStart?.compId === c.id && wireStart.pin === p.pin;
                      return (
                        <g key={p.pin}>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="5.5"
                            fill={isWiringHere ? '#FBBF24' : '#38BDF8'}
                            stroke="#09142B"
                            strokeWidth="1.8"
                            onClick={(e) => handlePinClick(e, c.id, p.pin)}
                            className="cursor-pointer"
                          />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Oscilloscope Probe Monitor */}
          <div className="bg-[#09142B] border border-slate-800 rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
              <div className="text-slate-200 font-medium">
                Live Oscilloscope Probe:{' '}
                <span className="text-sky-300 font-semibold">
                  {selectedComp
                    ? `${selectedComp.label} (${getComponentTypeName(selectedComp.type)})`
                    : 'Select a component'}
                </span>
              </div>
              {scopeSamples.length > 0 && (
                <div className="font-mono tabular-nums text-slate-300 flex items-center gap-3">
                  <span className="text-sky-300">
                    V = {scopeSamples[scopeSamples.length - 1].v.toFixed(2)} V
                  </span>
                  <span className="text-amber-300">
                    I = {scopeSamples[scopeSamples.length - 1].ma.toFixed(2)} mA
                  </span>
                </div>
              )}
            </div>
            <svg viewBox="0 0 600 120" className="w-full h-28 bg-slate-950 rounded-lg border border-slate-800">
              <line x1="20" y1="60" x2="580" y2="60" stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" />
              {scopeSamples.length > 1 && (
                <>
                  <polyline points={vPoints} fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <polyline points={maPoints} fill="none" stroke="#FBBF24" strokeWidth="1.8" />
                </>
              )}
              <text x="24" y="14" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
                Blue: Voltage (±{maxAbsV.toFixed(0)}V) · Amber: Current (±{maxAbsMa.toFixed(0)}mA)
              </text>
            </svg>
          </div>
        </div>

        {/* Component Inspector */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                {selectedComp ? `Part Inspector · ${getComponentTypeName(selectedComp.type)}` : 'Part Inspector'}
              </h2>
              {selectedComp && selectedComp.type !== 'ground' && (
                <button
                  type="button"
                  onClick={rotateSelected}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Rotate 90°</span>
                </button>
              )}
            </div>

            {selectedComp ? (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">Label</label>
                  <input
                    type="text"
                    maxLength={24}
                    value={selectedComp.label}
                    onChange={(e) => updateSelected({ label: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-medium"
                  />
                </div>

                {selectedComp.type === 'dc-source' && (
                  <div>
                    <label className="flex justify-between text-slate-600 mb-1">
                      <span>Voltage (V)</span>
                      <span className="font-mono font-semibold text-blue-700">{selectedComp.value} V</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={30}
                      step={0.5}
                      value={selectedComp.value}
                      onChange={(e) => updateSelected({ value: Number(e.target.value) })}
                      className="w-full accent-blue-700 cursor-pointer"
                    />
                  </div>
                )}

                {(selectedComp.type === 'resistor' || selectedComp.type === 'lamp') && (
                  <div>
                    <label className="block text-slate-600 mb-1">Resistance (Ω)</label>
                    <input
                      type="number"
                      min={1}
                      max={1000000}
                      step={10}
                      value={selectedComp.value}
                      onChange={(e) => updateSelected({ value: Math.max(1, Number(e.target.value)) })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                    {selectedComp.type === 'resistor' && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {[100, 220, 470, 1000, 4700, 10000].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => updateSelected({ value: v })}
                            className="px-2 py-0.5 text-[11px] font-mono bg-slate-100 hover:bg-blue-50 text-slate-700 rounded cursor-pointer"
                          >
                            {v >= 1000 ? `${v / 1000}k` : `${v}Ω`}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {selectedComp.type === 'capacitor' && (
                  <div>
                    <label className="block text-slate-600 mb-1">Capacitance (µF)</label>
                    <input
                      type="number"
                      min={1}
                      max={10000}
                      step={10}
                      value={selectedComp.value}
                      onChange={(e) => updateSelected({ value: Math.max(1, Number(e.target.value)) })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                )}

                {selectedComp.type === 'inductor' && (
                  <div>
                    <label className="block text-slate-600 mb-1">Inductance (mH)</label>
                    <input
                      type="number"
                      min={1}
                      max={5000}
                      step={10}
                      value={selectedComp.value}
                      onChange={(e) => updateSelected({ value: Math.max(1, Number(e.target.value)) })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                )}

                {selectedComp.type === 'led' && (
                  <div>
                    <label className="block text-slate-600 mb-1">LED Color & Forward Drop</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { color: 'red', vf: 1.9, label: 'Red (1.9V)' },
                          { color: 'green', vf: 2.2, label: 'Green (2.2V)' },
                          { color: 'amber', vf: 2.1, label: 'Amber (2.1V)' },
                          { color: 'blue', vf: 3.1, label: 'Blue (3.1V)' },
                        ] as { color: LedColor; vf: number; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.color}
                          type="button"
                          onClick={() => updateSelected({ ledColor: opt.color, value: opt.vf })}
                          className={`px-2 py-1.5 rounded-md border text-[11px] font-medium cursor-pointer ${
                            selectedComp.ledColor === opt.color
                              ? 'bg-blue-700 text-white border-blue-700'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedComp.type === 'npn-bjt' && (
                  <div>
                    <label className="block text-slate-600 mb-1">Current Gain (β / hFE)</label>
                    <input
                      type="number"
                      min={20}
                      max={400}
                      step={10}
                      value={selectedComp.value}
                      onChange={(e) => updateSelected({ value: Math.max(20, Number(e.target.value)) })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                )}

                {selectedComp.type === 'switch' && (
                  <button
                    type="button"
                    onClick={() => handleToggleSwitch(selectedComp.id)}
                    className={`w-full py-2 px-3 rounded-lg font-semibold cursor-pointer ${
                      selectedComp.value >= 0.5
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    Switch: {selectedComp.value >= 0.5 ? 'CLOSED (Conducting)' : 'OPEN (Isolated)'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={deleteSelected}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Component</span>
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Click any component on the workbench to edit its values, rotate it, or probe it on the oscilloscope.</p>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2">
            <h3 className="font-semibold text-slate-900">Real Physics Supported</h3>
            <p className="text-slate-600 leading-relaxed">
              Solves multi-node DC & transient RC/RL circuits using Modified Nodal Analysis with Backward-Euler companion models, piecewise 1N4007 diodes, color-banded resistors, and active/saturation NPN transistors.
            </p>
            <p className="text-slate-500 leading-relaxed">
              <strong>Roadmap:</strong> Sinusoidal AC phasor sources, MOSFETs, and Op-Amp macro-models.
            </p>
          </div>
        </div>
      </div>

      {/* Simulation Telemetry Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Live Circuit Telemetry</h2>
          {simResult.ok && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 tabular-nums">
              <CheckCircle2 className="w-4 h-4" />
              <span>Transient MNA Converged · t = {simResult.timeSec.toFixed(2)} s</span>
            </span>
          )}
        </div>

        {!simResult.ok && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Circuit Diagnostic</div>
              <p className="mt-0.5">{simResult.error}</p>
            </div>
          </div>
        )}

        {simResult.ok && (
          <div className="space-y-4">
            {simResult.warnings.length > 0 && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Zap className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{simResult.warnings.join(' ')}</span>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-3 font-medium">Component</th>
                    <th className="py-2.5 px-3 font-medium text-right">Terminal + / B</th>
                    <th className="py-2.5 px-3 font-medium text-right">Terminal − / C</th>
                    <th className="py-2.5 px-3 font-medium text-right">Drop ΔV</th>
                    <th className="py-2.5 px-3 font-medium text-right">Current</th>
                    <th className="py-2.5 px-3 font-medium text-right">Power</th>
                    <th className="py-2.5 px-3 font-medium">Measured Behavior</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {simResult.componentResults.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => {
                        setSelectedId(row.id);
                        setScopeSamples([]);
                      }}
                      className={`hover:bg-slate-50 cursor-pointer ${row.id === selectedId ? 'bg-blue-50/60' : ''}`}
                    >
                      <td className="py-2.5 px-3 font-medium text-slate-900">
                        {row.label}{' '}
                        <span className="text-slate-500 font-normal">
                          · {getComponentTypeName(row.type)}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                        {row.voltageA.toFixed(2)} V
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                        {row.voltageB.toFixed(2)} V
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900 font-semibold">
                        {row.voltageDrop.toFixed(2)} V
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-blue-700 font-semibold">
                        {Math.abs(row.currentAmps) >= 1
                          ? `${row.currentAmps.toFixed(3)} A`
                          : `${(row.currentAmps * 1000).toFixed(2)} mA`}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                        {row.powerWatts >= 1
                          ? `${row.powerWatts.toFixed(2)} W`
                          : `${(row.powerWatts * 1000).toFixed(1)} mW`}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{row.statusNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
