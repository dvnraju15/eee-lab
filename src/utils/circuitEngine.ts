export type SimComponentType =
  | 'dc-source'
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'diode'
  | 'led'
  | 'lamp'
  | 'npn-bjt'
  | 'switch'
  | 'ammeter'
  | 'voltmeter'
  | 'ground';

export type LedColor = 'red' | 'green' | 'blue' | 'amber';

export interface SimComponent {
  id: string;
  type: SimComponentType;
  label: string;
  x: number;
  y: number;
  rotation?: 0 | 90 | 180 | 270;
  value: number; // V for source, Ohms for resistor/lamp, uF for capacitor, mH for inductor, Vf for diode/led, 1/0 for switch, beta for npn
  ledColor?: LedColor;
}

export interface SimWire {
  id: string;
  fromCompId: string;
  fromPin: 0 | 1 | 2;
  toCompId: string;
  toPin: 0 | 1 | 2;
}

export interface TransientState {
  timeSec: number;
  capacitorVoltages: Record<string, number>;
  inductorCurrents: Record<string, number>;
}

export interface ComponentResult {
  id: string;
  label: string;
  type: SimComponentType;
  nodeA: number;
  nodeB: number;
  nodeC?: number;
  voltageA: number;
  voltageB: number;
  voltageC?: number;
  voltageDrop: number;
  currentAmps: number;
  secondaryCurrentAmps?: number; // e.g., Base current for BJT while primary is Collector current
  powerWatts: number;
  statusNote: string;
}

export interface CircuitSimulationResult {
  ok: boolean;
  error?: string;
  warnings: string[];
  timeSec: number;
  nodeVoltages: Record<number, number>;
  componentResults: ComponentResult[];
  wireCurrents: Record<string, number>;
  nextTransientState: TransientState;
}

export function createInitialTransientState(): TransientState {
  return {
    timeSec: 0,
    capacitorVoltages: {},
    inductorCurrents: {},
  };
}

export function getComponentPins(comp: SimComponent): { pin: 0 | 1 | 2; x: number; y: number; name: string }[] {
  const rot = ((comp.rotation || 0) * Math.PI) / 180;
  const rotatePt = (dx: number, dy: number) => ({
    x: Math.round(comp.x + dx * Math.cos(rot) - dy * Math.sin(rot)),
    y: Math.round(comp.y + dx * Math.sin(rot) + dy * Math.cos(rot)),
  });

  if (comp.type === 'ground') {
    const p = rotatePt(0, -18);
    return [{ pin: 0, x: p.x, y: p.y, name: 'GND' }];
  }

  if (comp.type === 'npn-bjt') {
    const pB = rotatePt(-40, 0);
    const pC = rotatePt(24, -32);
    const pE = rotatePt(24, 32);
    return [
      { pin: 0, x: pB.x, y: pB.y, name: 'B' },
      { pin: 1, x: pC.x, y: pC.y, name: 'C' },
      { pin: 2, x: pE.x, y: pE.y, name: 'E' },
    ];
  }

  const p0 = rotatePt(-44, 0);
  const p1 = rotatePt(44, 0);
  return [
    { pin: 0, x: p0.x, y: p0.y, name: comp.type === 'dc-source' || comp.type === 'led' || comp.type === 'diode' || comp.type === 'capacitor' ? '+' : 'A' },
    { pin: 1, x: p1.x, y: p1.y, name: comp.type === 'dc-source' || comp.type === 'led' || comp.type === 'diode' || comp.type === 'capacitor' ? '−' : 'B' },
  ];
}

export function getResistorColorBands(ohms: number): [string, string, string, string] {
  const colors = [
    '#1E293B', // 0 Black
    '#78350F', // 1 Brown
    '#DC2626', // 2 Red
    '#EA580C', // 3 Orange
    '#EAB308', // 4 Yellow
    '#16A34A', // 5 Green
    '#2563EB', // 6 Blue
    '#7C3AED', // 7 Violet
    '#64748B', // 8 Gray
    '#F8FAFC', // 9 White
  ];
  const val = Math.max(1, Math.round(ohms));
  const str = String(val);
  if (str.length === 1) {
    return [colors[0], colors[Number(str[0])], colors[0], '#D97706'];
  }
  const d1 = Number(str[0]);
  const d2 = Number(str[1]);
  const mult = Math.min(9, Math.max(0, str.length - 2));
  return [colors[d1] || colors[1], colors[d2] || colors[0], colors[mult] || colors[0], '#D97706'];
}

class UnionFind {
  private parent: Map<string, string> = new Map();

  add(key: string) {
    if (!this.parent.has(key)) this.parent.set(key, key);
  }

  find(key: string): string {
    const p = this.parent.get(key);
    if (!p || p === key) return key;
    const root = this.find(p);
    this.parent.set(key, root);
    return root;
  }

  union(a: string, b: string) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
}

function solveLinearSystem(matrix: number[][], rhs: number[]): number[] | null {
  const n = rhs.length;
  if (n === 0) return [];
  const A = matrix.map((row) => [...row]);
  const b = [...rhs];

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxVal = Math.abs(A[col][col]);
    for (let row = col + 1; row < n; row++) {
      const val = Math.abs(A[row][col]);
      if (val > maxVal) {
        maxVal = val;
        pivotRow = row;
      }
    }

    if (maxVal < 1e-12) {
      return null;
    }

    if (pivotRow !== col) {
      [A[col], A[pivotRow]] = [A[pivotRow], A[col]];
      [b[col], b[pivotRow]] = [b[pivotRow], b[col]];
    }

    const pivot = A[col][col];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / pivot;
      if (Math.abs(factor) < 1e-15) continue;
      for (let j = col; j < n; j++) {
        A[row][j] -= factor * A[col][j];
      }
      b[row] -= factor * b[col];
    }
  }

  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < n; j++) {
      sum -= A[i][j] * x[j];
    }
    x[i] = sum / A[i][i];
  }
  return x;
}

export function solveDCCircuit(
  components: SimComponent[],
  wires: SimWire[],
  prevState?: TransientState,
  dtSec = 0.02,
): CircuitSimulationResult {
  const state = prevState || createInitialTransientState();
  const warnings: string[] = [];

  if (components.length === 0) {
    return {
      ok: false,
      error: 'Workbench is empty. Place components or load a starter circuit.',
      warnings,
      timeSec: state.timeSec,
      nodeVoltages: {},
      componentResults: [],
      wireCurrents: {},
      nextTransientState: state,
    };
  }

  const sources = components.filter((c) => c.type === 'dc-source');
  if (sources.length === 0) {
    return {
      ok: false,
      error: 'No DC Power Supply found. Add a DC Voltage Source to energize the circuit.',
      warnings,
      timeSec: state.timeSec,
      nodeVoltages: {},
      componentResults: [],
      wireCurrents: {},
      nextTransientState: state,
    };
  }

  const uf = new UnionFind();
  for (const c of components) {
    const pins = getComponentPins(c);
    for (const p of pins) {
      uf.add(`${c.id}:${p.pin}`);
    }
  }

  for (const w of wires) {
    const k1 = `${w.fromCompId}:${w.fromPin}`;
    const k2 = `${w.toCompId}:${w.toPin}`;
    uf.add(k1);
    uf.add(k2);
    uf.union(k1, k2);
  }

  const explicitGrounds = components.filter((c) => c.type === 'ground');
  let groundRoot: string;
  if (explicitGrounds.length > 0) {
    for (let i = 1; i < explicitGrounds.length; i++) {
      uf.union(`${explicitGrounds[0].id}:0`, `${explicitGrounds[i].id}:0`);
    }
    groundRoot = uf.find(`${explicitGrounds[0].id}:0`);
  } else {
    groundRoot = uf.find(`${sources[0].id}:1`);
    warnings.push(`Using ${sources[0].label} (−) terminal as 0 V reference.`);
  }

  const rootToNode = new Map<string, number>();
  rootToNode.set(groundRoot, 0);
  let nextNodeId = 1;

  const getPinNode = (compId: string, pin: 0 | 1 | 2): number => {
    const r = uf.find(`${compId}:${pin}`);
    if (!rootToNode.has(r)) {
      rootToNode.set(r, nextNodeId++);
    }
    return rootToNode.get(r)!;
  };

  for (const c of components) {
    for (const p of getComponentPins(c)) {
      getPinNode(c.id, p.pin);
    }
  }

  const numNodes = nextNodeId - 1;
  if (numNodes === 0) {
    return {
      ok: false,
      error: 'All terminals are tied to 0 V Ground. Remove the short circuit.',
      warnings,
      timeSec: state.timeSec,
      nodeVoltages: { 0: 0 },
      componentResults: [],
      wireCurrents: {},
      nextTransientState: state,
    };
  }

  // Piecewise non-linear state for Diodes/LEDs and NPN Transistors
  const nonLinDiodes = components.filter((c) => c.type === 'led' || c.type === 'diode');
  const diodeOn = new Map<string, boolean>();
  for (const d of nonLinDiodes) diodeOn.set(d.id, true);

  const bjts = components.filter((c) => c.type === 'npn-bjt');
  // 'cutoff' | 'active' | 'sat'
  const bjtMode = new Map<string, 'cutoff' | 'active' | 'sat'>();
  const bjtIb = new Map<string, number>();
  for (const b of bjts) {
    bjtMode.set(b.id, 'cutoff');
    bjtIb.set(b.id, 0);
  }

  let finalSolution: number[] | null = null;
  let finalVoltageBranches: { comp: SimComponent; nPos: number; nNeg: number; voltage: number }[] = [];

  for (let iter = 0; iter < 12; iter++) {
    const voltageBranches: { comp: SimComponent; nPos: number; nNeg: number; voltage: number }[] = [];

    for (const c of components) {
      if (c.type === 'ground' || c.type === 'npn-bjt') continue;
      const nA = getPinNode(c.id, 0);
      const nB = getPinNode(c.id, 1);
      if (c.type === 'dc-source') {
        voltageBranches.push({ comp: c, nPos: nA, nNeg: nB, voltage: c.value });
      } else if (c.type === 'ammeter') {
        voltageBranches.push({ comp: c, nPos: nA, nNeg: nB, voltage: 0 });
      } else if (c.type === 'switch' && c.value >= 0.5) {
        voltageBranches.push({ comp: c, nPos: nA, nNeg: nB, voltage: 0 });
      }
    }

    const m = voltageBranches.length;
    const dim = numNodes + m;
    const A: number[][] = Array.from({ length: dim }, () => new Array(dim).fill(0));
    const z: number[] = new Array(dim).fill(0);

    // Tiny ground leak prevents singular matrix on isolated nodes
    for (let i = 0; i < numNodes; i++) {
      A[i][i] += 1e-9;
    }

    const addConductance = (n1: number, n2: number, g: number) => {
      if (n1 > 0) A[n1 - 1][n1 - 1] += g;
      if (n2 > 0) A[n2 - 1][n2 - 1] += g;
      if (n1 > 0 && n2 > 0) {
        A[n1 - 1][n2 - 1] -= g;
        A[n2 - 1][n1 - 1] -= g;
      }
    };

    const addCurrentSource = (nFrom: number, nTo: number, current: number) => {
      if (nFrom > 0) z[nFrom - 1] -= current;
      if (nTo > 0) z[nTo - 1] += current;
    };

    for (const c of components) {
      if (c.type === 'ground') continue;

      if (c.type === 'npn-bjt') {
        const nB = getPinNode(c.id, 0);
        const nC = getPinNode(c.id, 1);
        const nE = getPinNode(c.id, 2);
        const mode = bjtMode.get(c.id) || 'cutoff';
        const beta = Math.max(10, c.value || 100);
        const ib = bjtIb.get(c.id) || 0;

        if (mode === 'cutoff') {
          addConductance(nB, nE, 1e-8);
          addConductance(nC, nE, 1e-8);
        } else if (mode === 'active') {
          // Base-Emitter diode ON: Vf=0.7V, Rbe=80 Ohm
          addConductance(nB, nE, 1 / 80);
          addCurrentSource(nE, nB, 0.7 / 80);
          // Collector-Emitter controlled current source Ic = beta * Ib (flowing C -> E)
          const ic = Math.max(0, beta * ib);
          addConductance(nC, nE, 1e-4);
          addCurrentSource(nC, nE, ic);
        } else {
          // Saturation: Base-Emitter ON, Collector-Emitter saturated at Vce_sat = 0.2V, Rsat = 5 Ohm
          addConductance(nB, nE, 1 / 80);
          addCurrentSource(nE, nB, 0.7 / 80);
          addConductance(nC, nE, 1 / 5);
          addCurrentSource(nE, nC, 0.2 / 5);
        }
        continue;
      }

      const nA = getPinNode(c.id, 0);
      const nB = getPinNode(c.id, 1);

      if (c.type === 'resistor' || c.type === 'lamp') {
        const R = Math.max(0.1, c.value);
        addConductance(nA, nB, 1 / R);
      } else if (c.type === 'voltmeter') {
        addConductance(nA, nB, 1 / 1e7);
      } else if (c.type === 'switch' && c.value < 0.5) {
        addConductance(nA, nB, 1e-8);
      } else if (c.type === 'capacitor') {
        // Real Backward-Euler Companion Model: Geq = C / dt, Ieq = Geq * Vc_prev
        const capFarads = Math.max(1e-9, c.value * 1e-6);
        const gEq = capFarads / dtSec;
        const vPrev = state.capacitorVoltages[c.id] ?? 0;
        addConductance(nA, nB, gEq);
        addCurrentSource(nB, nA, gEq * vPrev);
      } else if (c.type === 'inductor') {
        // Real Backward-Euler Companion Model: Geq = dt / L_eff, Ieq = IL_prev
        const indHenries = Math.max(1e-6, c.value * 1e-3);
        const rCoil = 0.5;
        const gEq = dtSec / (indHenries + rCoil * dtSec);
        const iPrev = state.inductorCurrents[c.id] ?? 0;
        addConductance(nA, nB, gEq);
        addCurrentSource(nA, nB, iPrev);
      } else if (c.type === 'led' || c.type === 'diode') {
        const vf = c.type === 'diode' ? 0.7 : c.value;
        const rOn = c.type === 'diode' ? 2 : 15;
        if (diodeOn.get(c.id)) {
          addConductance(nA, nB, 1 / rOn);
          addCurrentSource(nB, nA, vf / rOn);
        } else {
          addConductance(nA, nB, 1e-8);
        }
      }
    }

    voltageBranches.forEach((vb, idx) => {
      const row = numNodes + idx;
      if (vb.nPos > 0) {
        A[vb.nPos - 1][row] += 1;
        A[row][vb.nPos - 1] += 1;
      }
      if (vb.nNeg > 0) {
        A[vb.nNeg - 1][row] -= 1;
        A[row][vb.nNeg - 1] -= 1;
      }
      z[row] = vb.voltage;
    });

    const sol = solveLinearSystem(A, z);
    if (!sol) {
      return {
        ok: false,
        error: 'Short-circuit voltage loop detected (two ideal sources in parallel or dead short across a DC source). Add series resistance.',
        warnings,
        timeSec: state.timeSec,
        nodeVoltages: {},
        componentResults: [],
        wireCurrents: {},
        nextTransientState: state,
      };
    }

    let changed = false;

    for (const d of nonLinDiodes) {
      const nA = getPinNode(d.id, 0);
      const nB = getPinNode(d.id, 1);
      const va = nA === 0 ? 0 : sol[nA - 1];
      const vb = nB === 0 ? 0 : sol[nB - 1];
      const vf = d.type === 'diode' ? 0.7 : d.value;
      const shouldOn = va - vb >= vf;
      if (shouldOn !== diodeOn.get(d.id)) {
        diodeOn.set(d.id, shouldOn);
        changed = true;
      }
    }

    for (const b of bjts) {
      const nB = getPinNode(b.id, 0);
      const nC = getPinNode(b.id, 1);
      const nE = getPinNode(b.id, 2);
      const vB = nB === 0 ? 0 : sol[nB - 1];
      const vC = nC === 0 ? 0 : sol[nC - 1];
      const vE = nE === 0 ? 0 : sol[nE - 1];
      const vbe = vB - vE;
      const vce = vC - vE;
      const beta = Math.max(10, b.value || 100);

      let nextMode: 'cutoff' | 'active' | 'sat' = 'cutoff';
      let nextIb = 0;

      if (vbe >= 0.7) {
        nextIb = (vbe - 0.7) / 80;
        if (vce < 0.25) {
          nextMode = 'sat';
        } else {
          // Check if saturated branch current exceeds active target
          if (bjtMode.get(b.id) === 'sat') {
            const iSat = (vce - 0.2) / 5;
            nextMode = iSat < beta * nextIb ? 'sat' : 'active';
          } else {
            nextMode = 'active';
          }
        }
      }

      if (nextMode !== bjtMode.get(b.id) || Math.abs(nextIb - (bjtIb.get(b.id) || 0)) > 1e-6) {
        bjtMode.set(b.id, nextMode);
        bjtIb.set(b.id, nextIb);
        changed = true;
      }
    }

    finalSolution = sol;
    finalVoltageBranches = voltageBranches;
    if (!changed) break;
  }

  if (!finalSolution) {
    return {
      ok: false,
      error: 'Circuit failed to converge. Check component connections.',
      warnings,
      timeSec: state.timeSec,
      nodeVoltages: {},
      componentResults: [],
      wireCurrents: {},
      nextTransientState: state,
    };
  }

  const nodeVoltages: Record<number, number> = { 0: 0 };
  for (let i = 1; i <= numNodes; i++) {
    nodeVoltages[i] = finalSolution[i - 1];
  }

  const branchCurrentMap = new Map<string, number>();
  finalVoltageBranches.forEach((vb, idx) => {
    branchCurrentMap.set(vb.comp.id, finalSolution![numNodes + idx]);
  });

  const nextCapVoltages: Record<string, number> = { ...state.capacitorVoltages };
  const nextIndCurrents: Record<string, number> = { ...state.inductorCurrents };
  const componentResults: ComponentResult[] = [];
  const compCurrentsByPin = new Map<string, number>(); // "compId:pin" -> conventional current LEAVING pin into wire

  for (const c of components) {
    if (c.type === 'ground') continue;

    if (c.type === 'npn-bjt') {
      const nB = getPinNode(c.id, 0);
      const nC = getPinNode(c.id, 1);
      const nE = getPinNode(c.id, 2);
      const vB = nodeVoltages[nB] ?? 0;
      const vC = nodeVoltages[nC] ?? 0;
      const vE = nodeVoltages[nE] ?? 0;
      const mode = bjtMode.get(c.id) || 'cutoff';
      const ib = mode === 'cutoff' ? 0 : Math.max(0, (vB - vE - 0.7) / 80);
      const beta = Math.max(10, c.value || 100);
      const ic =
        mode === 'cutoff'
          ? 0
          : mode === 'active'
            ? beta * ib + (vC - vE) * 1e-4
            : (vC - vE - 0.2) / 5;
      const ie = ib + ic;

      compCurrentsByPin.set(`${c.id}:0`, -ib);
      compCurrentsByPin.set(`${c.id}:1`, -ic);
      compCurrentsByPin.set(`${c.id}:2`, ie);

      componentResults.push({
        id: c.id,
        label: c.label,
        type: c.type,
        nodeA: nB,
        nodeB: nC,
        nodeC: nE,
        voltageA: vB,
        voltageB: vC,
        voltageC: vE,
        voltageDrop: vC - vE,
        currentAmps: ic,
        secondaryCurrentAmps: ib,
        powerWatts: Math.abs((vC - vE) * ic + (vB - vE) * ib),
        statusNote:
          mode === 'cutoff'
            ? 'Cutoff (OFF)'
            : mode === 'sat'
              ? `Saturated (ON · Ib=${(ib * 1000).toFixed(2)}mA)`
              : `Active (β=${beta} · Ib=${(ib * 1000).toFixed(2)}mA)`,
      });
      continue;
    }

    const nA = getPinNode(c.id, 0);
    const nB = getPinNode(c.id, 1);
    const va = nodeVoltages[nA] ?? 0;
    const vb = nodeVoltages[nB] ?? 0;
    const vDrop = va - vb;
    let current = 0;
    let statusNote = 'Active';

    if (c.type === 'dc-source') {
      current = -(branchCurrentMap.get(c.id) ?? 0); // Current leaving + pin into circuit
      compCurrentsByPin.set(`${c.id}:0`, current);
      compCurrentsByPin.set(`${c.id}:1`, -current);
      statusNote = current > 1e-5 ? 'Supplying DC power' : Math.abs(current) <= 1e-5 ? 'Standby (open loop)' : 'Charging / Reverse current';
    } else if (c.type === 'ammeter') {
      current = branchCurrentMap.get(c.id) ?? 0;
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      statusNote = `Reading ${(current * 1000).toFixed(2)} mA`;
    } else if (c.type === 'switch') {
      if (c.value >= 0.5) {
        current = branchCurrentMap.get(c.id) ?? 0;
        statusNote = 'Closed (ON)';
      } else {
        current = vDrop * 1e-8;
        statusNote = 'Open (OFF)';
      }
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
    } else if (c.type === 'resistor') {
      current = vDrop / Math.max(0.1, c.value);
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      const pwr = Math.abs(vDrop * current);
      statusNote = pwr > 0.5 ? 'High dissipation (>0.5 W)' : 'Normal ohmic drop';
    } else if (c.type === 'lamp') {
      current = vDrop / Math.max(0.1, c.value);
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      const pwr = Math.abs(vDrop * current);
      statusNote = pwr > 0.4 ? `Illuminated (${pwr.toFixed(2)} W)` : pwr > 0.05 ? 'Dim glow' : 'Unlit';
    } else if (c.type === 'voltmeter') {
      current = vDrop / 1e7;
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      statusNote = `Reading ${Math.abs(vDrop).toFixed(2)} V`;
    } else if (c.type === 'capacitor') {
      const capFarads = Math.max(1e-9, c.value * 1e-6);
      const gEq = capFarads / dtSec;
      const vPrev = state.capacitorVoltages[c.id] ?? 0;
      current = gEq * (vDrop - vPrev);
      nextCapVoltages[c.id] = vDrop;
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      statusNote = Math.abs(current) < 1e-4 ? `Charged (${vDrop.toFixed(2)} V)` : current > 0 ? `Charging (${vDrop.toFixed(2)} V)` : `Discharging (${vDrop.toFixed(2)} V)`;
    } else if (c.type === 'inductor') {
      const indHenries = Math.max(1e-6, c.value * 1e-3);
      const gEq = dtSec / (indHenries + 0.5 * dtSec);
      const iPrev = state.inductorCurrents[c.id] ?? 0;
      current = iPrev + gEq * vDrop;
      nextIndCurrents[c.id] = current;
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
      statusNote = Math.abs(vDrop) > 25 ? `Inductive spike (${vDrop.toFixed(1)} V)` : `Flux current ${(current * 1000).toFixed(1)} mA`;
    } else if (c.type === 'diode' || c.type === 'led') {
      const vf = c.type === 'diode' ? 0.7 : c.value;
      const rOn = c.type === 'diode' ? 2 : 15;
      if (diodeOn.get(c.id)) {
        current = (vDrop - vf) / rOn;
        const ma = current * 1000;
        statusNote =
          c.type === 'diode'
            ? `Forward conducting (${ma.toFixed(1)} mA)`
            : ma > 30
              ? 'Overcurrent (>30 mA!)'
              : ma >= 2
                ? `Glowing (${ma.toFixed(1)} mA)`
                : 'Dim forward bias';
      } else {
        current = 0;
        statusNote = vDrop < 0 ? 'Reverse biased (Blocking)' : 'Below Vf threshold (OFF)';
      }
      compCurrentsByPin.set(`${c.id}:0`, -current);
      compCurrentsByPin.set(`${c.id}:1`, current);
    }

    componentResults.push({
      id: c.id,
      label: c.label,
      type: c.type,
      nodeA: nA,
      nodeB: nB,
      voltageA: va,
      voltageB: vb,
      voltageDrop: vDrop,
      currentAmps: current,
      powerWatts: Math.abs(vDrop * current),
      statusNote,
    });
  }

  // Approximate wire currents cleanly for animated particle flow
  const wireCurrents: Record<string, number> = {};
  for (const w of wires) {
    const iFrom = compCurrentsByPin.get(`${w.fromCompId}:${w.fromPin}`) ?? 0;
    const iTo = -(compCurrentsByPin.get(`${w.toCompId}:${w.toPin}`) ?? 0);
    // Prefer single-wire pin flow when non-zero
    wireCurrents[w.id] = Math.abs(iFrom) >= Math.abs(iTo) ? iFrom : iTo;
  }

  return {
    ok: true,
    warnings,
    timeSec: state.timeSec + dtSec,
    nodeVoltages,
    componentResults,
    wireCurrents,
    nextTransientState: {
      timeSec: state.timeSec + dtSec,
      capacitorVoltages: nextCapVoltages,
      inductorCurrents: nextIndCurrents,
    },
  };
}

export interface CircuitPreset {
  id: string;
  name: string;
  description: string;
  components: SimComponent[];
  wires: SimWire[];
}

export const CIRCUIT_PRESETS: CircuitPreset[] = [
  {
    id: 'preset-rc-transient',
    name: 'RC Capacitor Charge & Discharge Lab',
    description: 'Flip the switch ON to charge the 470 µF capacitor through 1 kΩ, then flip OFF to watch it discharge through the parallel LED.',
    components: [
      { id: 'v1', type: 'dc-source', label: '9V Supply', x: 100, y: 180, rotation: 90, value: 9 },
      { id: 'sw1', type: 'switch', label: 'SW1', x: 220, y: 80, rotation: 0, value: 1 },
      { id: 'r1', type: 'resistor', label: 'R1 (1kΩ)', x: 350, y: 80, rotation: 0, value: 1000 },
      { id: 'c1', type: 'capacitor', label: 'C1 (470µF)', x: 470, y: 180, rotation: 90, value: 470 },
      { id: 'r2', type: 'resistor', label: 'R2 (470Ω)', x: 600, y: 130, rotation: 90, value: 470 },
      { id: 'led1', type: 'led', label: 'LED1', x: 600, y: 240, rotation: 90, value: 1.9, ledColor: 'green' },
      { id: 'gnd1', type: 'ground', label: 'GND', x: 100, y: 310, rotation: 0, value: 0 },
    ],
    wires: [
      { id: 'w1', fromCompId: 'v1', fromPin: 0, toCompId: 'sw1', toPin: 0 },
      { id: 'w2', fromCompId: 'sw1', fromPin: 1, toCompId: 'r1', toPin: 0 },
      { id: 'w3', fromCompId: 'r1', fromPin: 1, toCompId: 'c1', toPin: 0 },
      { id: 'w4', fromCompId: 'c1', fromPin: 0, toCompId: 'r2', toPin: 0 },
      { id: 'w5', fromCompId: 'r2', fromPin: 1, toCompId: 'led1', toPin: 0 },
      { id: 'w6', fromCompId: 'v1', fromPin: 1, toCompId: 'c1', toPin: 1 },
      { id: 'w7', fromCompId: 'c1', fromPin: 1, toCompId: 'led1', toPin: 1 },
      { id: 'w8', fromCompId: 'v1', fromPin: 1, toCompId: 'gnd1', toPin: 0 },
    ],
  },
  {
    id: 'preset-npn-driver',
    name: 'NPN Transistor LED Switch Driver',
    description: 'Toggle the base switch to control a higher-current 12 V LED & lamp load through an NPN BJT transistor.',
    components: [
      { id: 'v_base', type: 'dc-source', label: '5V Logic', x: 80, y: 200, rotation: 90, value: 5 },
      { id: 'sw1', type: 'switch', label: 'Base SW', x: 190, y: 120, rotation: 0, value: 1 },
      { id: 'rb', type: 'resistor', label: 'Rb (4.7kΩ)', x: 310, y: 120, rotation: 0, value: 4700 },
      { id: 'q1', type: 'npn-bjt', label: '2N2222', x: 430, y: 200, rotation: 0, value: 100 },
      { id: 'v_main', type: 'dc-source', label: '12V Rail', x: 630, y: 200, rotation: 90, value: 12 },
      { id: 'rc', type: 'resistor', label: 'Rc (330Ω)', x: 540, y: 80, rotation: 0, value: 330 },
      { id: 'led1', type: 'led', label: 'Red LED', x: 454, y: 110, rotation: 90, value: 1.9, ledColor: 'red' },
      { id: 'gnd1', type: 'ground', label: 'GND', x: 454, y: 310, rotation: 0, value: 0 },
    ],
    wires: [
      { id: 'w1', fromCompId: 'v_base', fromPin: 0, toCompId: 'sw1', toPin: 0 },
      { id: 'w2', fromCompId: 'sw1', fromPin: 1, toCompId: 'rb', toPin: 0 },
      { id: 'w3', fromCompId: 'rb', fromPin: 1, toCompId: 'q1', toPin: 0 },
      { id: 'w4', fromCompId: 'v_main', fromPin: 0, toCompId: 'rc', toPin: 1 },
      { id: 'w5', fromCompId: 'rc', fromPin: 0, toCompId: 'led1', toPin: 0 },
      { id: 'w6', fromCompId: 'led1', fromPin: 1, toCompId: 'q1', toPin: 1 },
      { id: 'w7', fromCompId: 'q1', fromPin: 2, toCompId: 'gnd1', toPin: 0 },
      { id: 'w8', fromCompId: 'v_base', fromPin: 1, toCompId: 'gnd1', toPin: 0 },
      { id: 'w9', fromCompId: 'v_main', fromPin: 1, toCompId: 'gnd1', toPin: 0 },
    ],
  },
  {
    id: 'preset-inductor-flyback',
    name: 'Inductor Coil + Flyback Diode Protection',
    description: 'Flip the switch OFF while current flows through the 500 mH inductor: the 1N4007 flyback diode safely circulates stored magnetic energy.',
    components: [
      { id: 'v1', type: 'dc-source', label: '12V Supply', x: 100, y: 180, rotation: 90, value: 12 },
      { id: 'sw1', type: 'switch', label: 'Coil SW', x: 220, y: 80, rotation: 0, value: 1 },
      { id: 'r1', type: 'resistor', label: 'R_coil (47Ω)', x: 350, y: 80, rotation: 0, value: 47 },
      { id: 'l1', type: 'inductor', label: 'L1 (500mH)', x: 470, y: 180, rotation: 90, value: 500 },
      { id: 'd1', type: 'diode', label: '1N4007', x: 600, y: 180, rotation: 270, value: 0.7 },
      { id: 'gnd1', type: 'ground', label: 'GND', x: 100, y: 310, rotation: 0, value: 0 },
    ],
    wires: [
      { id: 'w1', fromCompId: 'v1', fromPin: 0, toCompId: 'sw1', toPin: 0 },
      { id: 'w2', fromCompId: 'sw1', fromPin: 1, toCompId: 'r1', toPin: 0 },
      { id: 'w3', fromCompId: 'r1', fromPin: 1, toCompId: 'l1', toPin: 0 },
      { id: 'w4', fromCompId: 'l1', fromPin: 0, toCompId: 'd1', toPin: 1 },
      { id: 'w5', fromCompId: 'l1', fromPin: 1, toCompId: 'd1', toPin: 0 },
      { id: 'w6', fromCompId: 'l1', fromPin: 1, toCompId: 'v1', toPin: 1 },
      { id: 'w7', fromCompId: 'v1', fromPin: 1, toCompId: 'gnd1', toPin: 0 },
    ],
  },
  {
    id: 'preset-voltage-divider',
    name: 'Bench Divider with Multimeters & Lamp',
    description: 'Real 12 V power supply, color-banded resistors, digital voltmeter, series ammeter, and incandescent lamp load.',
    components: [
      { id: 'v1', type: 'dc-source', label: '12V Bench', x: 100, y: 180, rotation: 90, value: 12 },
      { id: 'am1', type: 'ammeter', label: 'Ammeter', x: 230, y: 80, rotation: 0, value: 0 },
      { id: 'r1', type: 'resistor', label: 'R1 (100Ω)', x: 370, y: 80, rotation: 0, value: 100 },
      { id: 'lamp1', type: 'lamp', label: '6V Lamp', x: 500, y: 180, rotation: 90, value: 100 },
      { id: 'vm1', type: 'voltmeter', label: 'Voltmeter', x: 630, y: 180, rotation: 90, value: 0 },
      { id: 'gnd1', type: 'ground', label: 'GND', x: 100, y: 310, rotation: 0, value: 0 },
    ],
    wires: [
      { id: 'w1', fromCompId: 'v1', fromPin: 0, toCompId: 'am1', toPin: 0 },
      { id: 'w2', fromCompId: 'am1', fromPin: 1, toCompId: 'r1', toPin: 0 },
      { id: 'w3', fromCompId: 'r1', fromPin: 1, toCompId: 'lamp1', toPin: 0 },
      { id: 'w4', fromCompId: 'lamp1', fromPin: 0, toCompId: 'vm1', toPin: 0 },
      { id: 'w5', fromCompId: 'lamp1', fromPin: 1, toCompId: 'v1', toPin: 1 },
      { id: 'w6', fromCompId: 'vm1', fromPin: 1, toCompId: 'lamp1', toPin: 1 },
      { id: 'w7', fromCompId: 'v1', fromPin: 1, toCompId: 'gnd1', toPin: 0 },
    ],
  },
];
