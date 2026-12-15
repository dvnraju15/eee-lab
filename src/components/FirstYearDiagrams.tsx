import React, { useEffect, useState } from 'react';
import { ZeroComponentVisualKey, ZeroModule } from '../data/learnFromZero';
import { getResistorColorBands } from '../utils/circuitEngine';

export const ZeroComponentRealVisual: React.FC<{
  visualKey: ZeroComponentVisualKey;
  className?: string;
}> = ({ visualKey, className = 'w-full h-36' }) => {
  const renderVisual = () => {
    switch (visualKey) {
      case 'resistor':
        return (
          <g>
            {/* Real-Life Side */}
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real Component</text>
            <line x1="25" y1="62" x2="55" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="135" y1="62" x2="165" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="55" y="48" width="80" height="28" rx="10" fill="#E7D3B0" stroke="#B49A70" strokeWidth="1.5" />
            <rect x="70" y="48" width="7" height="28" fill="#DC2626" />
            <rect x="84" y="48" width="7" height="28" fill="#DC2626" />
            <rect x="98" y="48" width="7" height="28" fill="#92400E" />
            <rect x="116" y="48" width="6" height="28" fill="#F59E0B" />
            <text x="95" y="96" fill="#E2E8F0" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">220 Ω ±5%</text>
            {/* Divider */}
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            {/* Circuit Symbol Side */}
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="205" y1="62" x2="232" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <polyline points="232,62 240,48 252,76 264,48 276,76 288,48 300,76 308,62" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="308" y1="62" x2="335" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <text x="270" y="96" fill="#38BDF8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">R</text>
          </g>
        );

      case 'capacitor':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real Component</text>
            <rect x="72" y="28" width="46" height="52" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.5" />
            <rect x="103" y="28" width="11" height="52" fill="#E2E8F0" />
            <text x="108.5" y="45" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">−</text>
            <text x="108.5" y="64" fill="#0F172A" fontSize="10" fontWeight="700" textAnchor="middle">−</text>
            <text x="87" y="57" fill="#EFF6FF" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">470µF</text>
            <line x1="84" y1="80" x2="84" y2="104" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="106" y1="80" x2="106" y2="98" stroke="#CBD5E1" strokeWidth="3" />
            <text x="72" y="100" fill="#34D399" fontSize="9" fontWeight="700">+</text>
            <text x="114" y="100" fill="#CBD5E1" fontSize="9" fontWeight="700">−</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="210" y1="62" x2="262" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <line x1="262" y1="42" x2="262" y2="82" stroke="#38BDF8" strokeWidth="3" />
            <path d="M 278 42 Q 270 62 278 82" fill="none" stroke="#38BDF8" strokeWidth="3" />
            <line x1="274" y1="62" x2="330" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <text x="248" y="48" fill="#34D399" fontSize="11">+</text>
            <text x="270" y="98" fill="#38BDF8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">C</text>
          </g>
        );

      case 'inductor':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real Copper Coil</text>
            <line x1="30" y1="62" x2="58" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="132" y1="62" x2="160" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="56" y="50" width="78" height="24" rx="4" fill="#334155" stroke="#475569" />
            {[62, 74, 86, 98, 110, 122].map((x) => (
              <rect key={x} x={x} y="43" width="7" height="38" rx="3" fill="#D97706" stroke="#FBBF24" strokeWidth="0.8" />
            ))}
            <text x="95" y="98" fill="#E2E8F0" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">Magnetic Core + Turns</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="205" y1="64" x2="232" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <path d="M 232 64 C 232 42, 251 42, 251 64 C 251 42, 270 42, 270 64 C 270 42, 289 42, 289 64 C 289 42, 308 42, 308 64" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
            <line x1="308" y1="64" x2="335" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <text x="270" y="98" fill="#F59E0B" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">L</text>
          </g>
        );

      case 'switch':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real Knife Switch</text>
            <rect x="48" y="64" width="94" height="22" rx="4" fill="#1E293B" stroke="#475569" />
            <circle cx="64" cy="64" r="6" fill="#D97706" />
            <circle cx="126" cy="64" r="6" fill="#D97706" />
            <line x1="64" y1="64" x2="118" y2="36" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="118" cy="36" r="6" fill="#EF4444" />
            <text x="95" y="102" fill="#E2E8F0" fontSize="9" textAnchor="middle">Breaks or Connects Path</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="210" y1="64" x2="246" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="246" cy="64" r="4" fill="#38BDF8" />
            <line x1="246" y1="64" x2="294" y2="42" stroke="#FBBF24" strokeWidth="2.8" />
            <circle cx="294" cy="64" r="4" fill="#38BDF8" />
            <line x1="294" y1="64" x2="330" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <text x="270" y="98" fill="#38BDF8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">SW</text>
          </g>
        );

      case 'fuse':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Glass Cartridge Fuse</text>
            <rect x="44" y="48" width="18" height="28" rx="3" fill="#CBD5E1" stroke="#94A3B8" />
            <rect x="128" y="48" width="18" height="28" rx="3" fill="#CBD5E1" stroke="#94A3B8" />
            <rect x="62" y="50" width="66" height="24" fill="rgba(148, 163, 184, 0.22)" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="62" y1="62" x2="128" y2="62" stroke="#FBBF24" strokeWidth="1.8" />
            <text x="95" y="96" fill="#E2E8F0" fontSize="9" textAnchor="middle">Thin Wire Melts on Fault</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="208" y1="62" x2="332" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <rect x="242" y="50" width="56" height="24" fill="none" stroke="#38BDF8" strokeWidth="2.2" />
            <text x="270" y="98" fill="#38BDF8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">FUSE</text>
          </g>
        );

      case 'diode':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real 1N4007 Diode</text>
            <line x1="30" y1="62" x2="60" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="130" y1="62" x2="160" y2="62" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="60" y="48" width="70" height="28" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
            <rect x="112" y="48" width="11" height="28" fill="#E2E8F0" />
            <text x="86" y="65" fill="#94A3B8" fontSize="8.5" textAnchor="middle" fontFamily="JetBrains Mono">1N4007</text>
            <text x="58" y="96" fill="#34D399" fontSize="9" textAnchor="middle">Anode (+)</text>
            <text x="128" y="96" fill="#FBBF24" fontSize="9" textAnchor="middle">Cathode (−)</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="210" y1="62" x2="255" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="255,44 255,80 286,62" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="2.4" />
            <line x1="286" y1="44" x2="286" y2="80" stroke="#38BDF8" strokeWidth="3" />
            <line x1="286" y1="62" x2="330" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <text x="270" y="98" fill="#38BDF8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">One-Way Flow →</text>
          </g>
        );

      case 'led':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real LED Bulb</text>
            <circle cx="95" cy="52" r="26" fill="rgba(239, 68, 68, 0.28)" />
            <path d="M 79 66 L 79 44 A 16 16 0 0 1 111 44 L 111 66 Z" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1.5" />
            <rect x="75" y="64" width="40" height="6" rx="2" fill="#B91C1C" />
            <line x1="87" y1="70" x2="87" y2="102" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="103" y1="70" x2="103" y2="92" stroke="#CBD5E1" strokeWidth="3" />
            <text x="73" y="96" fill="#34D399" fontSize="9">Long (+)</text>
            <text x="124" y="90" fill="#CBD5E1" fontSize="9">Short (−)</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="210" y1="64" x2="254" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="254,48 254,80 282,64" fill="rgba(239,68,68,0.35)" stroke="#FCA5A5" strokeWidth="2.2" />
            <line x1="282" y1="48" x2="282" y2="80" stroke="#FCA5A5" strokeWidth="2.8" />
            <line x1="282" y1="64" x2="330" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <line x1="268" y1="42" x2="280" y2="30" stroke="#FDE047" strokeWidth="1.8" />
            <polyline points="274,30 280,30 280,36" fill="none" stroke="#FDE047" strokeWidth="1.8" />
            <line x1="278" y1="45" x2="290" y2="33" stroke="#FDE047" strokeWidth="1.8" />
            <polyline points="284,33 290,33 290,39" fill="none" stroke="#FDE047" strokeWidth="1.8" />
            <text x="270" y="98" fill="#FCA5A5" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">LED</text>
          </g>
        );

      case 'transistor':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real TO-92 Transistor</text>
            <rect x="74" y="34" width="42" height="34" rx="5" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
            <text x="95" y="55" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">BC547</text>
            <line x1="82" y1="68" x2="72" y2="96" stroke="#CBD5E1" strokeWidth="2.8" />
            <line x1="95" y1="68" x2="95" y2="96" stroke="#CBD5E1" strokeWidth="2.8" />
            <line x1="108" y1="68" x2="118" y2="96" stroke="#CBD5E1" strokeWidth="2.8" />
            <text x="68" y="106" fill="#38BDF8" fontSize="9" textAnchor="middle">C</text>
            <text x="95" y="106" fill="#FBBF24" fontSize="9" textAnchor="middle">B</text>
            <text x="122" y="106" fill="#34D399" fontSize="9" textAnchor="middle">E</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol (NPN)</text>
            <circle cx="272" cy="64" r="24" fill="rgba(15,30,61,0.7)" stroke="#64748B" strokeWidth="1.5" />
            <line x1="226" y1="64" x2="262" y2="64" stroke="#94A3B8" strokeWidth="2" />
            <line x1="262" y1="50" x2="262" y2="78" stroke="#38BDF8" strokeWidth="3" />
            <line x1="262" y1="57" x2="292" y2="38" stroke="#94A3B8" strokeWidth="2" />
            <line x1="262" y1="71" x2="292" y2="90" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="282,79 290,89 278,87" fill="#FBBF24" />
            <text x="220" y="58" fill="#FBBF24" fontSize="9">B</text>
            <text x="298" y="42" fill="#38BDF8" fontSize="9">C</text>
            <text x="298" y="92" fill="#34D399" fontSize="9">E</text>
          </g>
        );

      case 'transformer':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Iron Core Transformer</text>
            <rect x="64" y="32" width="62" height="58" rx="4" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
            <rect x="81" y="44" width="28" height="34" rx="2" fill="#09142B" />
            {[38, 46, 54, 62, 70, 78].map((y) => (
              <rect key={y} x="58" y={y} width="24" height="5" rx="2" fill="#D97706" />
            ))}
            {[42, 54, 66].map((y) => (
              <rect key={y} x="108" y={y} width="24" height="6" rx="2" fill="#F59E0B" />
            ))}
            <text x="95" y="104" fill="#E2E8F0" fontSize="9" textAnchor="middle">Primary Coil ↔ Secondary</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <path d="M 248 40 C 260 40, 260 52, 248 52 C 260 52, 260 64, 248 64 C 260 64, 260 76, 248 76 C 260 76, 260 88, 248 88" fill="none" stroke="#38BDF8" strokeWidth="2.4" />
            <line x1="268" y1="38" x2="268" y2="90" stroke="#94A3B8" strokeWidth="2" />
            <line x1="274" y1="38" x2="274" y2="90" stroke="#94A3B8" strokeWidth="2" />
            <path d="M 294 40 C 282 40, 282 52, 294 52 C 282 52, 282 64, 294 64 C 282 64, 282 76, 294 76 C 282 76, 282 88, 294 88" fill="none" stroke="#FBBF24" strokeWidth="2.4" />
            <text x="270" y="104" fill="#38BDF8" fontSize="9.5" textAnchor="middle" fontFamily="JetBrains Mono">TX</text>
          </g>
        );

      case 'dc-motor':
        return (
          <g>
            <text x="95" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Real DC Motor</text>
            <rect x="52" y="38" width="76" height="46" rx="8" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="64" y="45" width="40" height="32" rx="3" fill="#1E293B" />
            <line x1="128" y1="61" x2="154" y2="61" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
            <line x1="40" y1="52" x2="52" y2="52" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="40" y1="70" x2="52" y2="70" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="95" y="102" fill="#E2E8F0" fontSize="9" textAnchor="middle">DC In → Spinning Shaft</text>
            <line x1="185" y1="18" x2="185" y2="104" stroke="#1E293B" strokeDasharray="3 3" />
            <text x="270" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Circuit Symbol</text>
            <line x1="215" y1="62" x2="246" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="270" cy="62" r="24" fill="#0F1E3D" stroke="#38BDF8" strokeWidth="2.4" />
            <line x1="294" y1="62" x2="325" y2="62" stroke="#94A3B8" strokeWidth="2" />
            <text x="270" y="68" fill="#F8FAFC" fontSize="16" fontWeight="700" textAnchor="middle">M</text>
          </g>
        );

      case 'breadboard':
        return (
          <g>
            <text x="180" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">How Holes Connect Internally Underneath</text>
            <rect x="34" y="26" width="292" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Top horizontal rail */}
            <line x1="50" y1="36" x2="310" y2="36" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="50" y1="43" x2="310" y2="43" stroke="#2563EB" strokeWidth="2.5" />
            {/* Vertical 5-hole groups */}
            {[62, 82, 102, 122, 142, 162, 182, 202, 222, 242, 262, 282, 302].map((x) => (
              <g key={x}>
                <line x1={x} y1="51" x2={x} y2="62" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
                <line x1={x} y1="71" x2={x} y2="82" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
            {/* Center trench */}
            <rect x="44" y="64" width="272" height="5" fill="#CBD5E1" />
            <text x="180" y="95" fill="#334155" fontSize="8.5" fontWeight="600" textAnchor="middle">
              Red/Blue: Horizontal Power Rails · Green: 5-Hole Vertical Columns
            </text>
          </g>
        );

      case 'multimeter':
        return (
          <g>
            <text x="180" y="18" fill="#94A3B8" fontSize="9.5" textAnchor="middle" fontWeight="600">Digital Multimeter Front Panel</text>
            <rect x="130" y="24" width="100" height="82" rx="8" fill="#EAB308" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="142" y="32" width="76" height="24" rx="3" fill="#0F172A" />
            <text x="180" y="48" fill="#38BDF8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">9.02 V</text>
            <circle cx="180" cy="76" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="180" y1="76" x2="170" y2="67" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="152" cy="96" r="4.5" fill="#DC2626" />
            <circle cx="180" cy="96" r="4.5" fill="#0F172A" />
            <circle cx="208" cy="96" r="4.5" fill="#DC2626" />
            <text x="90" y="54" fill="#FCA5A5" fontSize="9" textAnchor="middle">V⎓ / V~ / Ω</text>
            <text x="274" y="54" fill="#34D399" fontSize="9" textAnchor="middle">Red: VΩmA</text>
            <text x="274" y="72" fill="#CBD5E1" fontSize="9" textAnchor="middle">Black: COM (−)</text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 360 112"
      className={`rounded-lg bg-[#09142B] border border-slate-800 ${className}`}
      role="img"
      aria-label={`${visualKey} real life component and schematic symbol`}
    >
      {renderVisual()}
    </svg>
  );
};

export const FirstYearModuleDemo: React.FC<{
  demoKey: ZeroModule['demoKey'];
}> = ({ demoKey }) => {
  // Interactive states tailored across demos
  const [stageIdx, setStageIdx] = useState(0);
  const [material, setMaterial] = useState<'copper' | 'rubber' | 'silicon'>('copper');
  const [volts, setVolts] = useState(9);
  const [ohms, setOhms] = useState(300);
  const [isAc, setIsAc] = useState(true);
  const [compTab, setCompTab] = useState<'resistor' | 'capacitor' | 'fuse'>('resistor');
  const [capCharge, setCapCharge] = useState(false);
  const [fuseOverload, setFuseOverload] = useState(false);
  const [diodeForward, setDiodeForward] = useState(true);
  const [bjtBaseOn, setBjtBaseOn] = useState(true);
  const [circuitState, setCircuitState] = useState<'closed' | 'open' | 'short'>('closed');
  const [wiringMode, setWiringMode] = useState<'series' | 'parallel'>('parallel');
  const [bulb2Removed, setBulb2Removed] = useState(false);
  const [meterType, setMeterType] = useState<'voltmeter-good' | 'ammeter-good' | 'ammeter-short'>('voltmeter-good');
  const [dmmMode, setDmmMode] = useState<'vdc' | 'vac' | 'ohm' | 'beep'>('vdc');
  const [machineTab, setMachineTab] = useState<'motor' | 'transformer'>('motor');
  const [motorPower, setMotorPower] = useState(6);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase((p) => (p + 2) % 40);
    }, 60);
    return () => window.clearInterval(id);
  }, []);

  switch (demoKey) {
    case 'intro-eee': {
      const stages = [
        { name: '1. Power Plant', volt: '11,000 V AC', desc: 'Generators spin turbines (hydro, coal, solar) to create electricity.' },
        { name: '2. Step-Up Lines', volt: '132,000 V AC', desc: 'Transformers boost voltage super high so power travels long distances with low heat loss.' },
        { name: '3. Local Transformer', volt: '230 V AC', desc: 'Neighborhood transformer safely steps voltage down for homes and hostels.' },
        { name: '4. Phone Charger', volt: '5 V DC', desc: 'Electronic diodes and chips convert wall AC into steady 5 V DC for your phone!' },
      ];
      const cur = stages[stageIdx];
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Demonstration · Electricity’s Journey to Your Phone</span>
            <span className="text-xs font-mono text-amber-300 tabular-nums">{cur.volt}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {stages.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`p-2.5 rounded-lg text-left text-xs border transition-colors cursor-pointer ${
                  stageIdx === idx
                    ? 'bg-blue-600 border-sky-400 text-white font-semibold'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div>{s.name}</div>
                <div className="font-mono text-[10px] text-sky-200 mt-0.5">{s.volt}</div>
              </button>
            ))}
          </div>
          <svg viewBox="0 0 600 84" className="w-full h-20 bg-slate-950 rounded-lg border border-slate-800">
            <line x1="60" y1="42" x2="540" y2="42" stroke="#1E3A8A" strokeWidth="4" />
            <line x1="60" y1="42" x2="540" y2="42" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="5 12" strokeDashoffset={-phase} />
            {[75, 225, 375, 525].map((cx, i) => (
              <g key={cx} onClick={() => setStageIdx(i)} className="cursor-pointer">
                <circle cx={cx} cy="42" r="16" fill={stageIdx === i ? '#2563EB' : '#0F172A'} stroke={stageIdx === i ? '#38BDF8' : '#475569'} strokeWidth="2" />
                <text x={cx} y="46" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">{i + 1}</text>
              </g>
            ))}
          </svg>
          <p className="text-xs text-slate-200 leading-relaxed">{cur.desc}</p>
        </div>
      );
    }

    case 'fundamentals': {
      const matInfo = {
        copper: { label: 'Copper Wire (Conductor)', speed: 2.5, desc: 'Millions of free outer electrons hop easily from atom to atom! Current flows freely.' },
        rubber: { label: 'PVC Rubber (Insulator)', speed: 0, desc: 'Electrons are locked tightly inside atoms. Even with a battery push, zero current passes—keeping your fingers safe!' },
        silicon: { label: 'Silicon Chip (Semiconductor)', speed: 1, desc: 'Conducts moderately when triggered—the smart middle-ground material inside diodes and computer chips.' },
      }[material];
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Material Zoom · Watch Electrons Inside Atoms</span>
            <div className="flex gap-1.5">
              {(['copper', 'rubber', 'silicon'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMaterial(m)}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    material === m ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {m === 'copper' ? 'Copper (Conductor)' : m === 'rubber' ? 'Rubber (Insulator)' : 'Silicon (Semi)'}
                </button>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 600 90" className="w-full h-24 bg-slate-950 rounded-lg border border-slate-800">
            <rect x="30" y="18" width="540" height="54" rx="26" fill={material === 'copper' ? '#451A03' : material === 'rubber' ? '#1E293B' : '#1E1B4B'} stroke="#64748B" />
            {[90, 175, 260, 345, 430, 515].map((x) => (
              <g key={x}>
                <circle cx={x} cy="45" r="10" fill="#334155" stroke="#94A3B8" />
                <text x={x} y="49" fill="#E2E8F0" fontSize="10" textAnchor="middle">+</text>
              </g>
            ))}
            {[70, 140, 210, 280, 350, 420, 490].map((baseX, i) => {
              const offset = matInfo.speed === 0 ? 0 : (phase * matInfo.speed + baseX) % 480;
              const cx = matInfo.speed === 0 ? baseX + (i % 2 === 0 ? -8 : 8) : 55 + offset;
              return (
                <g key={baseX}>
                  <circle cx={cx} cy={i % 2 === 0 ? 32 : 58} r="5.5" fill="#38BDF8" />
                  <text x={cx} y={i % 2 === 0 ? 35 : 61} fill="#09142B" fontSize="8" fontWeight="700" textAnchor="middle">e⁻</text>
                </g>
              );
            })}
          </svg>
          <p className="text-xs text-slate-200">{matInfo.desc}</p>
        </div>
      );
    }

    case 'v-i-r':
    case 'ohms-law': {
      const currentAmps = volts / ohms;
      const currentMa = currentAmps * 1000;
      const glow = Math.min(1, currentMa / 80);
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">
              {demoKey === 'v-i-r'
                ? 'Interactive Push (V) vs. Squeeze (R) Explorer'
                : "Interactive Ohm's Law Bench · Slide Push & Resistance"}
            </span>
            <span className="font-mono text-xs text-amber-300 tabular-nums">
              I = {currentMa.toFixed(1)} mA ({currentAmps.toFixed(3)} A)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Electrical Push (Voltage V)</span>
                <span className="font-mono text-sky-300 tabular-nums">{volts} V</span>
              </label>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={volts}
                onChange={(e) => setVolts(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Pipe Narrowing (Resistance R)</span>
                <span className="font-mono text-amber-300 tabular-nums">{ohms} Ω</span>
              </label>
              <input
                type="range"
                min={100}
                max={1000}
                step={50}
                value={ohms}
                onChange={(e) => setOhms(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <svg viewBox="0 0 600 110" className="w-full h-28 bg-slate-950 rounded-lg border border-slate-800">
            <rect x="65" y="25" width="470" height="60" rx="8" fill="none" stroke="#1E3A8A" strokeWidth="4" />
            <rect
              x="65"
              y="25"
              width="470"
              height="60"
              rx="8"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeDasharray="4 14"
              strokeDashoffset={-phase * Math.max(0.4, Math.min(3.5, currentMa / 25))}
            />
            {/* Battery */}
            <rect x="35" y="34" width="60" height="42" rx="6" fill="#1E293B" stroke="#38BDF8" />
            <text x="65" y="59" fill="#38BDF8" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">{volts}V</text>
            {/* Resistor */}
            <rect x="245" y="13" width="110" height="24" rx="6" fill="#E7D3B0" stroke="#B49A70" />
            <text x="300" y="29" fill="#0F172A" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">{ohms} Ω</text>
            {/* Glowing Bulb */}
            <circle cx="535" cy="55" r={16 + glow * 10} fill={`rgba(251, 191, 36, ${0.15 + glow * 0.6})`} />
            <circle cx="535" cy="55" r="14" fill={glow > 0.1 ? '#FDE047' : '#334155'} stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="300" y="99" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">
              Push ({volts}V) ÷ Resistance ({ohms}Ω) = Flow ({currentMa.toFixed(1)} mA)
            </text>
          </svg>
        </div>
      );
    }

    case 'ac-dc':
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Waveform · Steady Battery DC vs. Oscillating Wall AC</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setIsAc(false)}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${!isAc ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                DC (Battery ⎓)
              </button>
              <button
                type="button"
                onClick={() => setIsAc(true)}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${isAc ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                AC (Wall Socket ~)
              </button>
            </div>
          </div>
          <svg viewBox="0 0 600 110" className="w-full h-28 bg-slate-950 rounded-lg border border-slate-800">
            <line x1="20" y1="62" x2="580" y2="62" stroke="#334155" strokeDasharray="3 3" />
            {isAc ? (
              <path
                d="M 30 62 Q 75 18, 120 62 T 210 62 T 300 62 T 390 62 T 480 62 T 570 62"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.8"
              />
            ) : (
              <line x1="30" y1="28" x2="570" y2="28" stroke="#34D399" strokeWidth="3" />
            )}
            {/* Animated electron dot showing direction */}
            {(() => {
              const xPos = isAc ? 300 + Math.sin(phase * 0.22) * 140 : 40 + ((phase * 12) % 520);
              return (
                <g>
                  <circle cx={xPos} cy="90" r="7" fill="#FBBF24" />
                  <text x={xPos} y="93" fill="#09142B" fontSize="8.5" fontWeight="700" textAnchor="middle">e⁻</text>
                </g>
              );
            })()}
          </svg>
          <p className="text-xs text-slate-300">
            {isAc
              ? 'Watch the yellow electron wiggle smoothly back and forth (50 times per second in wall sockets) matching the +/− sine wave.'
              : 'Watch the yellow electron march steadily in ONE direction from + to −, matching a flat constant DC voltage line.'}
          </p>
        </div>
      );

    case 'electrical-components': {
      const bands = getResistorColorBands(ohms);
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Component Tester</span>
            <div className="flex gap-1.5">
              {(['resistor', 'capacitor', 'fuse'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setCompTab(t)}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    compTab === t ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {t === 'resistor' ? 'Color Bands' : t === 'capacitor' ? 'Capacitor Bucket' : 'Fuse Safety'}
                </button>
              ))}
            </div>
          </div>

          {compTab === 'resistor' && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {[100, 220, 470, 1000, 4700].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setOhms(v)}
                    className={`px-2.5 py-1 rounded text-xs font-mono cursor-pointer ${
                      ohms === v ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-200'
                    }`}
                  >
                    {v >= 1000 ? `${v / 1000} kΩ` : `${v} Ω`}
                  </button>
                ))}
              </div>
              <svg viewBox="0 0 600 84" className="w-full h-20 bg-slate-950 rounded-lg border border-slate-800">
                <line x1="120" y1="42" x2="480" y2="42" stroke="#CBD5E1" strokeWidth="4" />
                <rect x="200" y="20" width="200" height="44" rx="14" fill="#E7D3B0" stroke="#B49A70" strokeWidth="2" />
                <rect x="235" y="20" width="14" height="44" fill={bands[0]} />
                <rect x="268" y="20" width="14" height="44" fill={bands[1]} />
                <rect x="301" y="20" width="14" height="44" fill={bands[2]} />
                <rect x="355" y="20" width="12" height="44" fill={bands[3]} />
              </svg>
              <p className="text-xs text-slate-300">Notice how the 3rd color band changes whenever the resistance jumps by ×10 zeros!</p>
            </div>
          )}

          {compTab === 'capacitor' && (
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-950 p-4 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setCapCharge((c) => !c)}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-xs font-semibold cursor-pointer shrink-0"
              >
                {capCharge ? 'Disconnect Battery (Discharge into LED)' : 'Connect 9V Battery (Fill Bucket)'}
              </button>
              <div className="flex-1 w-full">
                <div className="flex justify-between text-xs mb-1">
                  <span>Capacitor Charge Level</span>
                  <span className="font-mono text-sky-300">{capCharge ? '9.0 V (Full)' : 'Discharging slowly → 0 V'}</span>
                </div>
                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-700 ${capCharge ? 'w-full bg-sky-400' : 'w-1/4 bg-amber-400'}`} />
                </div>
              </div>
            </div>
          )}

          {compTab === 'fuse' && (
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-950 p-4 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setFuseOverload((f) => !f)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
                  fuseOverload ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                }`}
              >
                {fuseOverload ? 'Replace with New Fuse' : 'Simulate Short Circuit Overload'}
              </button>
              <p className="text-xs text-slate-200">
                {fuseOverload
                  ? 'FAULT DETECTED: Current jumped above safe limit, so the thin fuse wire melted in half and cut power before wires caught fire!'
                  : 'Normal Operation: Thin alloy wire carries safe current cleanly inside its glass tube.'}
              </p>
            </div>
          )}
        </div>
      );
    }

    case 'electronic-components':
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive One-Way Diode & Transistor Switch</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDiodeForward((v) => !v)}
                className="px-3 py-1 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
              >
                Flip Diode Battery: {diodeForward ? 'Forward (+ → −)' : 'Reverse (Blocked)'}
              </button>
              <button
                type="button"
                onClick={() => setBjtBaseOn((v) => !v)}
                className="px-3 py-1 rounded-md text-xs font-medium bg-blue-600 text-white cursor-pointer"
              >
                Transistor Base: {bjtBaseOn ? 'ON (1 mA)' : 'OFF (0 mA)'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1.5">
              <div className="font-semibold text-slate-100">LED + Diode Polarity Test</div>
              <div className={diodeForward ? 'text-emerald-400 font-semibold' : 'text-red-400 font-semibold'}>
                {diodeForward ? 'LIGHT ON · Forward Biased (Current flows cleanly)' : 'LIGHT OFF · Reverse Biased (One-way gate closed!)'}
              </div>
              <p className="text-slate-400">Flipping the battery stops reverse flow instantly—just like a one-way valve.</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-1.5">
              <div className="font-semibold text-slate-100">NPN Transistor Amplification (β = 100)</div>
              <div className={bjtBaseOn ? 'text-amber-300 font-semibold' : 'text-slate-400 font-semibold'}>
                {bjtBaseOn ? '1 mA Base → 100 mA Load Running!' : '0 mA Base → 0 mA Load OFF'}
              </div>
              <p className="text-slate-400">A whisper-small finger/sensor signal at the Base switches a 100× larger output current.</p>
            </div>
          </div>
        </div>
      );

    case 'circuit-fundamentals':
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Circuit State Tester</span>
            <div className="flex gap-1.5">
              {(
                [
                  { id: 'closed', label: 'Closed (Safe ON)' },
                  { id: 'open', label: 'Open (Wire Cut)' },
                  { id: 'short', label: 'Short Circuit Hazard!' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCircuitState(opt.id)}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    circuitState === opt.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs space-y-2">
            <div className="font-mono tabular-nums text-sm font-bold">
              {circuitState === 'closed' && <span className="text-emerald-400">Normal Loop · Current = 45 mA · Bulb Glowing Brightly</span>}
              {circuitState === 'open' && <span className="text-slate-300">Open Break · Current = 0.0 mA · Bulb OFF (Safe)</span>}
              {circuitState === 'short' && <span className="text-red-400">BYPASS WIRE ACROSS BATTERY · Massive Surge Current · FUSE TRIPS!</span>}
            </div>
            <p className="text-slate-400">
              {circuitState === 'closed' && 'Complete loop from + through load back to − allows controlled current.'}
              {circuitState === 'open' && 'Any single gap in the loop breaks the circular track and stops all electrons.'}
              {circuitState === 'short' && 'Electricity takes the zero-ohm shortcut instead of the bulb—this is why fuses and MCBs exist!'}
            </p>
          </div>
        </div>
      );

    case 'series-parallel':
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive 2-Bulb Wiring Lab</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setWiringMode('series')}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${wiringMode === 'series' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                Series Loop
              </button>
              <button
                type="button"
                onClick={() => setWiringMode('parallel')}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${wiringMode === 'parallel' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                Parallel Lanes
              </button>
              <button
                type="button"
                onClick={() => setBulb2Removed((r) => !r)}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${bulb2Removed ? 'bg-amber-600 text-white' : 'bg-slate-800 text-amber-300'}`}
              >
                {bulb2Removed ? 'Plug Bulb 2 Back In' : 'Unscrew Bulb 2'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs">
            <div className="p-3 rounded-lg border border-slate-800 text-center space-y-1">
              <div className="font-semibold">Bulb 1</div>
              <div className={wiringMode === 'series' && bulb2Removed ? 'text-slate-500' : wiringMode === 'parallel' ? 'text-amber-300 font-bold' : 'text-amber-200'}>
                {wiringMode === 'series' && bulb2Removed
                  ? 'OFF (Broken Loop!)'
                  : wiringMode === 'parallel'
                    ? 'FULL BRIGHTNESS (9 V)'
                    : 'HALF DIM (Splits 4.5 V)'}
              </div>
            </div>
            <div className="p-3 rounded-lg border border-slate-800 text-center space-y-1">
              <div className="font-semibold">Bulb 2</div>
              <div className={bulb2Removed ? 'text-slate-500' : wiringMode === 'parallel' ? 'text-amber-300 font-bold' : 'text-amber-200'}>
                {bulb2Removed
                  ? 'UNSCREWED / OPEN'
                  : wiringMode === 'parallel'
                    ? 'FULL BRIGHTNESS (9 V)'
                    : 'HALF DIM (Splits 4.5 V)'}
              </div>
            </div>
          </div>
        </div>
      );

    case 'measurements': {
      const mInfo = {
        'voltmeter-good': {
          status: 'CORRECT · Reads 9.00 V safely across the resistor',
          detail: 'Voltmeter sits in PARALLEL (10 MΩ inside), stealing almost zero current so the circuit runs normally.',
        },
        'ammeter-good': {
          status: 'CORRECT · Reads 30.0 mA flowing through the loop',
          detail: 'Ammeter sits IN SERIES (inline) so all loop current passes cleanly through it.',
        },
        'ammeter-short': {
          status: 'DANGER · Fuse Blown! Never put an Ammeter in Parallel!',
          detail: 'Because an Ammeter has near-zero internal resistance, placing it across + and − creates a direct short circuit!',
        },
      }[meterType];
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-3">
          <div className="text-xs font-semibold text-sky-300">Interactive Meter Placement Checker</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setMeterType('voltmeter-good')} className={`px-3 py-1.5 rounded-md text-xs cursor-pointer ${meterType === 'voltmeter-good' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
              Voltmeter in Parallel
            </button>
            <button type="button" onClick={() => setMeterType('ammeter-good')} className={`px-3 py-1.5 rounded-md text-xs cursor-pointer ${meterType === 'ammeter-good' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
              Ammeter in Series
            </button>
            <button type="button" onClick={() => setMeterType('ammeter-short')} className={`px-3 py-1.5 rounded-md text-xs cursor-pointer ${meterType === 'ammeter-short' ? 'bg-red-600 text-white' : 'bg-slate-800 text-red-300'}`}>
              Wrong: Ammeter in Parallel
            </button>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs space-y-1">
            <div className={`font-semibold ${meterType === 'ammeter-short' ? 'text-red-400' : 'text-emerald-400'}`}>{mInfo.status}</div>
            <p className="text-slate-300">{mInfo.detail}</p>
          </div>
        </div>
      );
    }

    case 'instruments': {
      const dmmRead = {
        vdc: { lcd: '9.04 V DC', desc: 'Measures steady battery or DC power supply voltage (V⎓).' },
        vac: { lcd: '230.1 V AC', desc: 'Measures wall socket or transformer secondary AC voltage (V~).' },
        ohm: { lcd: '472 Ω', desc: 'Measures resistor value—ALWAYS switch circuit power OFF first!' },
        beep: { lcd: '0.2 Ω · BEEP!', desc: 'Checks if a wire or PCB trace is intact without breaks.' },
      }[dmmMode];
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Multimeter Dial Simulator</span>
            <span className="font-mono text-sm font-bold text-amber-300 bg-slate-950 px-3 py-1 rounded border border-slate-700">{dmmRead.lcd}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'vdc', label: 'V⎓ (DC Volts)' },
                { id: 'vac', label: 'V~ (AC Volts)' },
                { id: 'ohm', label: 'Ω (Resistance)' },
                { id: 'beep', label: 'Continuity Beep' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDmmMode(m.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                  dmmMode === m.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300">{dmmRead.desc}</p>
        </div>
      );
    }

    case 'machines':
      return (
        <div className="bg-[#09142B] text-white rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-sky-300">Interactive Machine Demo · Motor vs. Transformer</span>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setMachineTab('motor')} className={`px-3 py-1 rounded-md text-xs cursor-pointer ${machineTab === 'motor' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
                DC Motor Speed
              </button>
              <button type="button" onClick={() => setMachineTab('transformer')} className={`px-3 py-1 rounded-md text-xs cursor-pointer ${machineTab === 'transformer' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
                Step-Down Transformer
              </button>
            </div>
          </div>
          {machineTab === 'motor' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span>DC Supply Voltage: <strong className="font-mono text-sky-300">{motorPower} V</strong></span>
                <span className="font-mono text-amber-300 tabular-nums">Shaft Speed ≈ {motorPower * 250} RPM</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={2}
                value={motorPower}
                onChange={(e) => setMotorPower(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <svg viewBox="0 0 600 90" className="w-full h-22 bg-slate-950 rounded-lg border border-slate-800">
                <rect x="190" y="15" width="40" height="60" rx="4" fill="#DC2626" />
                <text x="210" y="50" fill="#FFFFFF" fontSize="14" fontWeight="700" textAnchor="middle">N</text>
                <rect x="370" y="15" width="40" height="60" rx="4" fill="#2563EB" />
                <text x="390" y="50" fill="#FFFFFF" fontSize="14" fontWeight="700" textAnchor="middle">S</text>
                <g transform={`translate(300,45) rotate(${motorPower === 0 ? 0 : (phase * motorPower * 2) % 360})`}>
                  <rect x="-26" y="-14" width="52" height="28" rx="6" fill="none" stroke="#F59E0B" strokeWidth="4" />
                  <circle cx="0" cy="0" r="6" fill="#E2E8F0" />
                </g>
              </svg>
            </div>
          ) : (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs space-y-1.5">
              <div className="font-mono text-sky-300 font-semibold">Primary: 230 V AC (1,000 turns) → Secondary: 11.5 V AC (50 turns)</div>
              <p className="text-slate-300">Zero moving parts! Changing AC magnetism in the shared iron core steps 230 V safely down for your lab kit.</p>
            </div>
          )}
        </div>
      );
  }
};
