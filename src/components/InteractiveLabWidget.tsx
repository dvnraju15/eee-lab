import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ExperimentItem } from '../types/eee';

interface InteractiveLabWidgetProps {
  preset?: ExperimentItem['interactivePreset'];
}

export const InteractiveLabWidget: React.FC<InteractiveLabWidgetProps> = ({ preset = 'ohms-law' }) => {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(220);
  const [resistance2, setResistance2] = useState(330);
  const [topology, setTopology] = useState<'series' | 'parallel'>('series');
  const [rectifierMode, setRectifierMode] = useState<'half' | 'bridge'>('bridge');
  const [filterCap, setFilterCap] = useState(true);
  const [dutyCycle, setDutyCycle] = useState(50);
  const [converterMode, setConverterMode] = useState<'buck' | 'boost'>('buck');
  const [freqHz, setFreqHz] = useState(50);
  const [poles, setPoles] = useState(4);
  const [slipPct, setSlipPct] = useState(4);
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(true);
  const [gateType, setGateType] = useState<'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR'>('AND');
  const [turnsRatio, setTurnsRatio] = useState(10); // N1/N2
  const [loadTorque, setLoadTorque] = useState(2);
  const [modIndex, setModIndex] = useState(0.85);
  const [diodeType, setDiodeType] = useState<'si' | 'red-led' | 'blue-led'>('si');
  const [meterType, setMeterType] = useState<'digital' | 'analog'>('digital');

  const resetDefaults = () => {
    setVoltage(12);
    setResistance(220);
    setResistance2(330);
    setDutyCycle(50);
    setFreqHz(50);
    setPoles(4);
    setSlipPct(4);
    setTurnsRatio(10);
    setLoadTorque(2);
    setModIndex(0.85);
  };

  // Render specialized interactive physics lab
  if (preset === 'logic-gates') {
    const evaluateGate = (a: boolean, b: boolean) => {
      switch (gateType) {
        case 'AND': return a && b;
        case 'OR': return a || b;
        case 'NAND': return !(a && b);
        case 'NOR': return !(a || b);
        case 'XOR': return a !== b;
      }
    };
    const out = evaluateGate(inputA, inputB);
    const rows: [boolean, boolean][] = [
      [false, false],
      [false, true],
      [true, false],
      [true, true],
    ];

    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Interactive Logic Gate Bench</h3>
            <p className="text-xs text-slate-400">Toggle inputs A and B and inspect live gate output + truth table.</p>
          </div>
          <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {(['AND', 'OR', 'NAND', 'NOR', 'XOR'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGateType(g)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  gateType === g ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="bg-slate-900/70 border border-slate-800 rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-200">Input A</span>
              <button
                type="button"
                onClick={() => setInputA((v) => !v)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
                  inputA ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}
              >
                {inputA ? 'HIGH (1 · 5V)' : 'LOW (0 · 0V)'}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-200">Input B</span>
              <button
                type="button"
                onClick={() => setInputB((v) => !v)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
                  inputB ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}
              >
                {inputB ? 'HIGH (1 · 5V)' : 'LOW (0 · 0V)'}
              </button>
            </div>
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">Output Y ({gateType})</span>
              <span
                className={`px-4 py-2 rounded-lg text-sm font-mono font-bold ${
                  out ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {out ? '1 (LED ON · 5.0V)' : '0 (LED OFF · 0.0V)'}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono border border-slate-800 rounded-lg overflow-hidden">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="py-2 px-3 text-left">A</th>
                  <th className="py-2 px-3 text-left">B</th>
                  <th className="py-2 px-3 text-right">Y ({gateType})</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([a, b], idx) => {
                  const active = a === inputA && b === inputB;
                  const res = evaluateGate(a, b);
                  return (
                    <tr
                      key={idx}
                      className={`border-t border-slate-800 ${active ? 'bg-blue-900/40 text-white font-semibold' : 'text-slate-300'}`}
                    >
                      <td className="py-2 px-3 tabular-nums">{a ? '1' : '0'}</td>
                      <td className="py-2 px-3 tabular-nums">{b ? '1' : '0'}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{res ? '1' : '0'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'rectifier' || preset === 'controlled-rectifier') {
    const vPeak = voltage * 1.414;
    const vAvg =
      rectifierMode === 'half'
        ? filterCap ? vPeak * 0.92 : vPeak / Math.PI
        : filterCap ? vPeak * 0.96 - 1.4 : (2 * vPeak) / Math.PI;
    const rippleFreq = rectifierMode === 'half' ? 50 : 100;

    const pointsInput: string[] = [];
    const pointsOut: string[] = [];
    for (let x = 0; x <= 280; x += 4) {
      const phase = (x / 280) * Math.PI * 4;
      const s = Math.sin(phase);
      const yIn = 55 - s * 36;
      pointsInput.push(`${x + 10},${yIn.toFixed(1)}`);

      let outNorm = 0;
      if (rectifierMode === 'half') {
        outNorm = s > 0 ? s : 0;
      } else {
        outNorm = Math.abs(s);
      }
      if (filterCap) {
        outNorm = Math.max(rectifierMode === 'half' ? 0.78 : 0.88, outNorm);
      }
      const yOut = 55 - outNorm * 34;
      pointsOut.push(`${x + 10},${yOut.toFixed(1)}`);
    }

    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Interactive Rectifier Oscilloscope</h3>
            <p className="text-xs text-slate-400">Compare AC input sine wave vs. rectified & capacitor-filtered DC output.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRectifierMode('half')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                rectifierMode === 'half' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Half-Wave
            </button>
            <button
              type="button"
              onClick={() => setRectifierMode('bridge')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                rectifierMode === 'bridge' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Full-Wave Bridge
            </button>
            <button
              type="button"
              onClick={() => setFilterCap((c) => !c)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                filterCap ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Filter Capacitor: {filterCap ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-lg p-3">
            <svg viewBox="0 0 300 110" className="w-full h-44">
              <line x1="10" y1="55" x2="290" y2="55" stroke="rgba(148,163,184,0.25)" strokeDasharray="3 3" />
              <polyline points={pointsInput.join(' ')} fill="none" stroke="#64748B" strokeWidth="1.5" />
              <polyline points={pointsOut.join(' ')} fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <text x="14" y="15" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">Gray: AC Input ({voltage}V RMS)</text>
              <text x="160" y="15" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono">Blue: Output DC</text>
            </svg>
          </div>

          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Transformer Secondary RMS</span>
                <span className="font-mono tabular-nums text-sky-300">{voltage} V AC</span>
              </label>
              <input
                type="range"
                min={6}
                max={24}
                step={1}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-xs font-mono">
              <div>
                <div className="text-slate-400">Peak AC</div>
                <div className="text-base font-semibold text-white tabular-nums">{vPeak.toFixed(1)} V</div>
              </div>
              <div>
                <div className="text-slate-400">Avg DC Out</div>
                <div className="text-base font-semibold text-sky-300 tabular-nums">{Math.max(0, vAvg).toFixed(2)} V</div>
              </div>
              <div>
                <div className="text-slate-400">Ripple Freq</div>
                <div className="text-base font-semibold text-white tabular-nums">{rippleFreq} Hz</div>
              </div>
              <div>
                <div className="text-slate-400">Topology</div>
                <div className="text-base font-semibold text-white">{rectifierMode === 'half' ? '1 Diode' : '4 Diodes'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'dc-dc-converter' || preset === 'inverter') {
    const isInverter = preset === 'inverter';
    const dFrac = dutyCycle / 100;
    const vOut = isInverter
      ? (modIndex * voltage) / Math.SQRT2
      : converterMode === 'buck'
        ? voltage * dFrac
        : voltage / Math.max(0.15, 1 - dFrac);

    const pwmPoints: string[] = [];
    for (let i = 0; i < 6; i++) {
      const xStart = 12 + i * 46;
      const onW = (isInverter ? 23 + Math.sin(i) * 12 * modIndex : 46 * dFrac);
      pwmPoints.push(`${xStart},78 ${xStart},24 ${xStart + onW},24 ${xStart + onW},78 ${xStart + 46},78`);
    }

    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">
              {isInverter ? 'Interactive PWM Inverter Analyzer' : 'Interactive DC-DC Converter Lab'}
            </h3>
            <p className="text-xs text-slate-400">Adjust switching parameters and inspect real-time conversion output.</p>
          </div>
          {!isInverter && (
            <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setConverterMode('buck')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  converterMode === 'buck' ? 'bg-blue-600 text-white' : 'text-slate-300'
                }`}
              >
                Buck (Step-Down)
              </button>
              <button
                type="button"
                onClick={() => setConverterMode('boost')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  converterMode === 'boost' ? 'bg-blue-600 text-white' : 'text-slate-300'
                }`}
              >
                Boost (Step-Up)
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-lg p-3">
            <svg viewBox="0 0 300 100" className="w-full h-40">
              <polyline points={pwmPoints.join(' ')} fill="none" stroke="#38BDF8" strokeWidth="2.2" />
              <line
                x1="12"
                y1={Math.max(15, 78 - (isInverter ? modIndex * 45 : dFrac * 54))}
                x2="288"
                y2={Math.max(15, 78 - (isInverter ? modIndex * 45 : dFrac * 54))}
                stroke="#FBBF24"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text x="14" y="14" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
                Blue: Switching Gate PWM · Amber: Average Output Level
              </text>
            </svg>
          </div>

          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>DC Input Bus (Vin)</span>
                <span className="font-mono tabular-nums text-sky-300">{voltage} V</span>
              </label>
              <input
                type="range"
                min={5}
                max={48}
                step={1}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {isInverter ? (
              <div>
                <label className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Modulation Index (ma)</span>
                  <span className="font-mono tabular-nums text-sky-300">{modIndex.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min={0.2}
                  max={1.0}
                  step={0.05}
                  value={modIndex}
                  onChange={(e) => setModIndex(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>
            ) : (
              <div>
                <label className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>PWM Duty Cycle (D)</span>
                  <span className="font-mono tabular-nums text-sky-300">{dutyCycle}%</span>
                </label>
                <input
                  type="range"
                  min={15}
                  max={80}
                  step={5}
                  value={dutyCycle}
                  onChange={(e) => setDutyCycle(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>
            )}

            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-3 font-mono text-xs">
              <div>
                <div className="text-slate-400">{isInverter ? 'AC RMS Out' : 'Ideal Vout'}</div>
                <div className="text-lg font-bold text-sky-300 tabular-nums">{vOut.toFixed(2)} V</div>
              </div>
              <div>
                <div className="text-slate-400">Formula</div>
                <div className="text-xs text-slate-200 mt-1">
                  {isInverter ? 'ma·Vdc/√2' : converterMode === 'buck' ? 'D × Vin' : 'Vin / (1−D)'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'induction-motor' || preset === 'synchronous' || preset === 'dc-motor' || preset === 'dc-generator' || preset === 'transformer') {
    if (preset === 'transformer') {
      const v2 = (voltage * 10) / turnsRatio; // scaled with primary 10× reference or direct 230V
      const primaryV = voltage * 10; // 60V–240V
      const secV = primaryV / turnsRatio;
      const i2 = secV / resistance;
      const i1 = i2 / turnsRatio;
      return (
        <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Interactive Transformer Turns & Load Bench</h3>
              <p className="text-xs text-slate-400">Adjust primary voltage, turns ratio (N1:N2), and secondary load resistance.</p>
            </div>
            <button type="button" onClick={resetDefaults} className="p-2 text-slate-400 hover:text-white cursor-pointer" aria-label="Reset parameters">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Primary Voltage (V1)</span>
                <span className="font-mono text-sky-300 tabular-nums">{primaryV} V</span>
              </label>
              <input type="range" min={10} max={24} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Turns Ratio (N1 : N2)</span>
                <span className="font-mono text-sky-300 tabular-nums">{turnsRatio} : 1</span>
              </label>
              <input type="range" min={2} max={20} value={turnsRatio} onChange={(e) => setTurnsRatio(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Secondary Load (RL)</span>
                <span className="font-mono text-sky-300 tabular-nums">{resistance} Ω</span>
              </label>
              <input type="range" min={20} max={500} step={10} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs">
            <div>
              <div className="text-slate-400">Secondary Voltage (V2)</div>
              <div className="text-lg font-bold text-sky-300 tabular-nums">{secV.toFixed(2)} V</div>
            </div>
            <div>
              <div className="text-slate-400">Secondary Current (I2)</div>
              <div className="text-lg font-bold text-white tabular-nums">{(i2 * 1000).toFixed(1)} mA</div>
            </div>
            <div>
              <div className="text-slate-400">Primary Current (I1)</div>
              <div className="text-lg font-bold text-white tabular-nums">{(i1 * 1000).toFixed(1)} mA</div>
            </div>
            <div>
              <div className="text-slate-400">Apparent Power (VA)</div>
              <div className="text-lg font-bold text-amber-300 tabular-nums">{(secV * i2).toFixed(2)} VA</div>
            </div>
          </div>
          <div className="sr-only">{v2}</div>
        </div>
      );
    }

    if (preset === 'dc-motor' || preset === 'dc-generator') {
      const ra = 1.2;
      const ia = 1.5 + loadTorque * 2.1;
      const eb = Math.max(0, voltage - ia * ra);
      const rpm = Math.round(eb * 145);
      return (
        <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-white mb-1">Interactive DC Machine Speed & Back-EMF Bench</h3>
          <p className="text-xs text-slate-400 mb-5">Adjust armature supply voltage and shaft load torque (Ra = 1.2 Ω).</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Armature Supply (Va)</span>
                <span className="font-mono text-sky-300 tabular-nums">{voltage} V</span>
              </label>
              <input type="range" min={6} max={24} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Mechanical Shaft Load</span>
                <span className="font-mono text-sky-300 tabular-nums">{loadTorque} N·m</span>
              </label>
              <input type="range" min={0} max={5} step={0.5} value={loadTorque} onChange={(e) => setLoadTorque(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs">
            <div>
              <div className="text-slate-400">Back-EMF (Eb)</div>
              <div className="text-lg font-bold text-sky-300 tabular-nums">{eb.toFixed(2)} V</div>
            </div>
            <div>
              <div className="text-slate-400">Armature Current (Ia)</div>
              <div className="text-lg font-bold text-white tabular-nums">{ia.toFixed(2)} A</div>
            </div>
            <div>
              <div className="text-slate-400">Rotor Speed</div>
              <div className="text-lg font-bold text-amber-300 tabular-nums">{rpm} RPM</div>
            </div>
            <div>
              <div className="text-slate-400">Shaft Power</div>
              <div className="text-lg font-bold text-white tabular-nums">{(eb * ia).toFixed(1)} W</div>
            </div>
          </div>
        </div>
      );
    }

    const ns = (120 * freqHz) / poles;
    const nr = preset === 'synchronous' ? ns : ns * (1 - slipPct / 100);
    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-1">
          {preset === 'synchronous' ? 'Interactive Synchronous Machine Speed Bench' : 'Interactive 3-Phase Induction Motor Slip Analyzer'}
        </h3>
        <p className="text-xs text-slate-400 mb-5">Explore synchronous speed Ns = 120f / P and rotor slip dynamics.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Supply Frequency (f)</span>
              <span className="font-mono text-sky-300 tabular-nums">{freqHz} Hz</span>
            </label>
            <input type="range" min={15} max={60} step={5} value={freqHz} onChange={(e) => setFreqHz(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Stator Poles (P)</span>
              <span className="font-mono text-sky-300 tabular-nums">{poles} Poles</span>
            </label>
            <input type="range" min={2} max={8} step={2} value={poles} onChange={(e) => setPoles(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          {preset !== 'synchronous' && (
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Load Slip (s)</span>
                <span className="font-mono text-sky-300 tabular-nums">{slipPct}%</span>
              </label>
              <input type="range" min={1} max={10} step={0.5} value={slipPct} onChange={(e) => setSlipPct(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs">
          <div>
            <div className="text-slate-400">Synchronous Speed (Ns)</div>
            <div className="text-lg font-bold text-sky-300 tabular-nums">{ns.toFixed(0)} RPM</div>
          </div>
          <div>
            <div className="text-slate-400">Actual Rotor Speed (Nr)</div>
            <div className="text-lg font-bold text-white tabular-nums">{nr.toFixed(0)} RPM</div>
          </div>
          <div>
            <div className="text-slate-400">Rotor Current Freq</div>
            <div className="text-lg font-bold text-amber-300 tabular-nums">
              {preset === 'synchronous' ? '0.0 Hz (Locked)' : `${((slipPct / 100) * freqHz).toFixed(2)} Hz`}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Series-Parallel interactive bench
  if (preset === 'series-parallel') {
    const req = topology === 'series' ? resistance + resistance2 : (resistance * resistance2) / (resistance + resistance2);
    const itot = voltage / req;
    const v1 = topology === 'series' ? itot * resistance : voltage;
    const v2 = topology === 'series' ? itot * resistance2 : voltage;
    const i1 = topology === 'series' ? itot : voltage / resistance;
    const i2 = topology === 'series' ? itot : voltage / resistance2;

    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Series vs. Parallel Network Calculator</h3>
            <p className="text-xs text-slate-400">Switch circuit configuration and observe live branch voltages and currents.</p>
          </div>
          <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setTopology('series')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                topology === 'series' ? 'bg-blue-600 text-white' : 'text-slate-300'
              }`}
            >
              Series Loop
            </button>
            <button
              type="button"
              onClick={() => setTopology('parallel')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                topology === 'parallel' ? 'bg-blue-600 text-white' : 'text-slate-300'
              }`}
            >
              Parallel Branches
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>DC Source (Vs)</span>
              <span className="font-mono text-sky-300 tabular-nums">{voltage} V</span>
            </label>
            <input type="range" min={3} max={24} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Resistor R1</span>
              <span className="font-mono text-sky-300 tabular-nums">{resistance} Ω</span>
            </label>
            <input type="range" min={50} max={1000} step={10} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Resistor R2</span>
              <span className="font-mono text-sky-300 tabular-nums">{resistance2} Ω</span>
            </label>
            <input type="range" min={50} max={1000} step={10} value={resistance2} onChange={(e) => setResistance2(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs">
          <div>
            <div className="text-slate-400">Req</div>
            <div className="text-base font-bold text-sky-300 tabular-nums">{req.toFixed(1)} Ω</div>
          </div>
          <div>
            <div className="text-slate-400">I_total</div>
            <div className="text-base font-bold text-white tabular-nums">{(itot * 1000).toFixed(1)} mA</div>
          </div>
          <div>
            <div className="text-slate-400">V(R1) / I(R1)</div>
            <div className="text-sm font-semibold text-slate-200 tabular-nums">{v1.toFixed(2)}V / {(i1 * 1000).toFixed(1)}mA</div>
          </div>
          <div>
            <div className="text-slate-400">V(R2) / I(R2)</div>
            <div className="text-sm font-semibold text-slate-200 tabular-nums">{v2.toFixed(2)}V / {(i2 * 1000).toFixed(1)}mA</div>
          </div>
          <div>
            <div className="text-slate-400">Total Power</div>
            <div className="text-base font-bold text-amber-300 tabular-nums">{(voltage * itot).toFixed(2)} W</div>
          </div>
        </div>
      </div>
    );
  }

  // Measurement / Meter loading bench
  if (preset === 'measurement') {
    const rDiv = resistance * 100; // kOhm range
    const rMeter = meterType === 'digital' ? 10_000_000 : 100_000;
    const rParallel = (rDiv * rMeter) / (rDiv + rMeter);
    const vIdeal = voltage / 2;
    const vMeasured = (voltage * rParallel) / (rDiv + rParallel);
    const errorPct = ((vIdeal - vMeasured) / vIdeal) * 100;

    return (
      <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Voltmeter Loading Effect Simulator</h3>
            <p className="text-xs text-slate-400">Compare 10 MΩ Digital Multimeter vs. 100 kΩ Analog Meter across equal divider resistors.</p>
          </div>
          <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setMeterType('digital')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                meterType === 'digital' ? 'bg-blue-600 text-white' : 'text-slate-300'
              }`}
            >
              Digital (10 MΩ)
            </button>
            <button
              type="button"
              onClick={() => setMeterType('analog')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                meterType === 'analog' ? 'bg-blue-600 text-white' : 'text-slate-300'
              }`}
            >
              Analog (100 kΩ)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Divider Supply (Vs)</span>
              <span className="font-mono text-sky-300 tabular-nums">{voltage} V</span>
            </label>
            <input type="range" min={4} max={24} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Divider Arm Resistance (R1 = R2)</span>
              <span className="font-mono text-sky-300 tabular-nums">{(rDiv / 1000).toFixed(0)} kΩ</span>
            </label>
            <input type="range" min={10} max={1000} step={10} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs">
          <div>
            <div className="text-slate-400">True Unloaded V</div>
            <div className="text-lg font-bold text-white tabular-nums">{vIdeal.toFixed(3)} V</div>
          </div>
          <div>
            <div className="text-slate-400">Meter Reading</div>
            <div className="text-lg font-bold text-sky-300 tabular-nums">{vMeasured.toFixed(3)} V</div>
          </div>
          <div>
            <div className="text-slate-400">Loading Error</div>
            <div className={`text-lg font-bold tabular-nums ${errorPct > 5 ? 'text-amber-400' : 'text-sky-300'}`}>
              −{errorPct.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Diode / LED / Zener / Transistor / Ohm's Law default live bench
  const isDiodeOrLed = preset === 'diode' || preset === 'led' || preset === 'zener';
  const vf = preset === 'zener' ? 5.1 : diodeType === 'si' ? 0.7 : diodeType === 'red-led' ? 1.9 : 3.1;
  const currentAmps = isDiodeOrLed
    ? preset === 'zener'
      ? Math.max(0, (voltage - 5.1) / resistance)
      : Math.max(0, (voltage - vf) / resistance)
    : voltage / resistance;
  const vOutZener = preset === 'zener' ? Math.min(voltage, 5.1) : voltage;
  const powerW = (isDiodeOrLed ? currentAmps * (voltage - (preset === 'zener' ? vOutZener : vf)) : voltage * currentAmps);

  const curvePoints: string[] = [];
  for (let vx = 0; vx <= 24; vx += 1) {
    const px = 20 + (vx / 24) * 250;
    const iVal = isDiodeOrLed ? Math.max(0, (vx - vf) / resistance) : vx / resistance;
    const maxI = 24 / Math.max(50, resistance);
    const py = 90 - Math.min(1, iVal / Math.max(0.01, maxI)) * 70;
    curvePoints.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return (
    <div className="bg-[#09142B] text-slate-100 rounded-xl border border-slate-800 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {preset === 'zener'
              ? 'Interactive Zener Shunt Regulator Bench'
              : isDiodeOrLed
                ? 'Interactive Diode / LED Forward Bias Bench'
                : "Interactive Ohm's Law V–I Characteristic Bench"}
          </h3>
          <p className="text-xs text-slate-400">Adjust voltage and series resistance to inspect live current, power, and V–I curve.</p>
        </div>
        {(preset === 'diode' || preset === 'led') && (
          <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button type="button" onClick={() => setDiodeType('si')} className={`px-2.5 py-1 text-xs rounded-md cursor-pointer ${diodeType === 'si' ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>Si 0.7V</button>
            <button type="button" onClick={() => setDiodeType('red-led')} className={`px-2.5 py-1 text-xs rounded-md cursor-pointer ${diodeType === 'red-led' ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>Red LED 1.9V</button>
            <button type="button" onClick={() => setDiodeType('blue-led')} className={`px-2.5 py-1 text-xs rounded-md cursor-pointer ${diodeType === 'blue-led' ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>Blue LED 3.1V</button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-lg p-3">
          <svg viewBox="0 0 290 105" className="w-full h-40">
            <line x1="20" y1="90" x2="275" y2="90" stroke="#475569" strokeWidth="1" />
            <line x1="20" y1="15" x2="20" y2="90" stroke="#475569" strokeWidth="1" />
            <polyline points={curvePoints.join(' ')} fill="none" stroke="#38BDF8" strokeWidth="2.5" />
            <circle
              cx={20 + (voltage / 24) * 250}
              cy={90 - Math.min(1, currentAmps / Math.max(0.01, 24 / Math.max(50, resistance))) * 70}
              r="4.5"
              fill="#FBBF24"
            />
            <text x="24" y="16" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">Current (mA) vs. Supply Voltage (0–24V)</text>
          </svg>
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Supply Voltage (Vs)</span>
              <span className="font-mono text-sky-300 tabular-nums">{voltage} V</span>
            </label>
            <input type="range" min={0} max={24} step={0.5} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>
          <div>
            <label className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Series Resistor (R)</span>
              <span className="font-mono text-sky-300 tabular-nums">{resistance} Ω</span>
            </label>
            <input type="range" min={50} max={1000} step={10} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="w-full accent-blue-500 cursor-pointer" />
          </div>

          <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <div className="text-slate-400">Loop Current</div>
              <div className="text-base font-bold text-sky-300 tabular-nums">{(currentAmps * 1000).toFixed(2)} mA</div>
            </div>
            <div>
              <div className="text-slate-400">{preset === 'zener' ? 'Regulated Vout' : 'Resistor Power'}</div>
              <div className="text-base font-bold text-amber-300 tabular-nums">
                {preset === 'zener' ? `${vOutZener.toFixed(2)} V` : `${(powerW * 1000).toFixed(0)} mW`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
