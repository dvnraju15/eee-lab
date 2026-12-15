import React from 'react';

interface SchematicSvgProps {
  kind: string;
  className?: string;
}

export const SchematicSvg: React.FC<SchematicSvgProps> = ({ kind, className = 'w-full h-44' }) => {
  const stroke = '#93C5FD';
  const accent = '#38BDF8';
  const warm = '#FBBF24';

  const renderSymbol = () => {
    switch (kind) {
      case 'resistor':
      case 'ohms-law':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="20" y1="60" x2="70" y2="60" />
            <polyline points="70,60 80,42 96,78 112,42 128,78 144,42 160,78 170,60" stroke={accent} strokeWidth="2.5" />
            <line x1="170" y1="60" x2="220" y2="60" />
            <text x="120" y="28" fill="#E2E8F0" fontSize="12" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">R (Ω)</text>
            <text x="120" y="102" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">V = I × R</text>
          </g>
        );
      case 'capacitor':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round">
            <line x1="30" y1="60" x2="105" y2="60" />
            <line x1="105" y1="30" x2="105" y2="90" stroke={accent} strokeWidth="3" />
            <line x1="135" y1="30" x2="135" y2="90" stroke={accent} strokeWidth="3" />
            <line x1="135" y1="60" x2="210" y2="60" />
            <text x="120" y="20" fill="#E2E8F0" fontSize="12" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">C (Farads)</text>
            <text x="120" y="108" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">I = C · dV/dt</text>
          </g>
        );
      case 'inductor':
      case 'transformer':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round">
            <line x1="20" y1="65" x2="55" y2="65" />
            <path d="M55 65 C55 40, 82 40, 82 65 C82 40, 109 40, 109 65 C109 40, 136 40, 136 65 C136 40, 163 40, 163 65" stroke={accent} strokeWidth="2.5" />
            <line x1="163" y1="65" x2="220" y2="65" />
            {kind === 'transformer' && (
              <>
                <line x1="65" y1="30" x2="155" y2="30" stroke={warm} strokeWidth="2" />
                <line x1="65" y1="36" x2="155" y2="36" stroke={warm} strokeWidth="2" />
              </>
            )}
            <text x="120" y="98" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">
              {kind === 'transformer' ? 'V1 / V2 = N1 / N2' : 'V = L · dI/dt'}
            </text>
          </g>
        );
      case 'diode':
      case 'zener':
      case 'led':
      case 'rectifier':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="30" y1="60" x2="95" y2="60" />
            <polygon points="95,38 95,82 140,60" fill="rgba(56,189,248,0.18)" stroke={accent} strokeWidth="2.5" />
            {kind === 'zener' ? (
              <polyline points="130,36 140,38 140,82 150,84" stroke={warm} strokeWidth="2.5" />
            ) : (
              <line x1="140" y1="36" x2="140" y2="84" stroke={accent} strokeWidth="2.5" />
            )}
            <line x1="140" y1="60" x2="210" y2="60" />
            {kind === 'led' && (
              <g stroke={warm} strokeWidth="1.8">
                <line x1="138" y1="30" x2="154" y2="16" />
                <polyline points="148,16 154,16 154,22" />
                <line x1="154" y1="38" x2="170" y2="24" />
                <polyline points="164,24 170,24 170,30" />
              </g>
            )}
            <text x="120" y="106" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">
              {kind === 'zener' ? 'Vz Breakdown Regulator' : kind === 'led' ? 'Forward Vf ≈ 1.8V–3.3V' : 'Anode (+) → Cathode (−)'}
            </text>
          </g>
        );
      case 'transistor':
      case 'mosfet':
      case 'igbt':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round">
            <circle cx="120" cy="60" r="34" stroke="rgba(148,163,184,0.4)" strokeWidth="1.5" />
            <line x1="45" y1="60" x2="104" y2="60" />
            <line x1="104" y1="38" x2="104" y2="82" stroke={accent} strokeWidth="3" />
            <line x1="104" y1="48" x2="142" y2="28" />
            <line x1="142" y1="28" x2="142" y2="14" />
            <line x1="104" y1="72" x2="142" y2="92" />
            <line x1="142" y1="92" x2="142" y2="106" />
            <polygon points="130,82 140,91 126,91" fill={warm} stroke="none" />
            <text x="58" y="52" fill="#E2E8F0" fontSize="10" stroke="none" fontFamily="JetBrains Mono">{kind === 'transistor' ? 'B' : 'G'}</text>
            <text x="152" y="24" fill="#E2E8F0" fontSize="10" stroke="none" fontFamily="JetBrains Mono">{kind === 'mosfet' ? 'D' : 'C'}</text>
            <text x="152" y="102" fill="#E2E8F0" fontSize="10" stroke="none" fontFamily="JetBrains Mono">{kind === 'mosfet' ? 'S' : 'E'}</text>
          </g>
        );
      case 'motor':
      case 'generator':
      case 'dc-motor':
      case 'dc-generator':
      case 'induction-motor':
      case 'synchronous':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none">
            <circle cx="120" cy="56" r="32" stroke={accent} strokeWidth="2.5" fill="rgba(56,189,248,0.08)" />
            <line x1="40" y1="56" x2="88" y2="56" />
            <line x1="152" y1="56" x2="200" y2="56" />
            <rect x="82" y="46" width="8" height="20" fill={warm} stroke="none" />
            <rect x="150" y="46" width="8" height="20" fill={warm} stroke="none" />
            <text x="120" y="62" fill="#F8FAFC" fontSize="22" fontWeight="700" textAnchor="middle" stroke="none" fontFamily="Outfit">
              {kind.includes('generator') ? 'G' : 'M'}
            </text>
            <text x="120" y="106" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">
              {kind.includes('generator') ? 'Mechanical → Electrical' : 'Electrical → Mechanical Torque'}
            </text>
          </g>
        );
      case 'relay':
      case 'switch':
      case 'breaker':
      case 'switching':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round">
            <line x1="30" y1="64" x2="88" y2="64" />
            <circle cx="92" cy="64" r="4" fill={accent} />
            <line x1="95" y1="62" x2="146" y2="38" stroke={warm} strokeWidth="2.5" />
            <circle cx="150" cy="64" r="4" fill={accent} />
            <line x1="154" y1="64" x2="210" y2="64" />
            {kind === 'relay' && (
              <rect x="85" y="78" width="70" height="22" rx="4" stroke={accent} strokeDasharray="4 3" />
            )}
            <text x="120" y="24" fill="#E2E8F0" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">
              {kind === 'breaker' ? 'Overcurrent Trip Mechanism' : kind === 'relay' ? 'Electromagnetic Coil Switch' : 'Controlled Path Break'}
            </text>
          </g>
        );
      case 'battery':
      case 'sensor':
      case 'measurement':
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round">
            <line x1="35" y1="60" x2="96" y2="60" />
            <line x1="96" y1="30" x2="96" y2="90" stroke={accent} strokeWidth="3" />
            <line x1="112" y1="45" x2="112" y2="75" stroke={warm} strokeWidth="3" />
            <line x1="128" y1="30" x2="128" y2="90" stroke={accent} strokeWidth="3" />
            <line x1="144" y1="45" x2="144" y2="75" stroke={warm} strokeWidth="3" />
            <line x1="144" y1="60" x2="205" y2="60" />
            <text x="82" y="42" fill="#E2E8F0" fontSize="13" stroke="none" fontFamily="JetBrains Mono">+</text>
            <text x="154" y="42" fill="#E2E8F0" fontSize="13" stroke="none" fontFamily="JetBrains Mono">−</text>
            <text x="120" y="108" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">DC Source / Transducer Reference</text>
          </g>
        );
      default:
        return (
          <g stroke={stroke} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="48" y="28" width="144" height="62" rx="6" stroke="rgba(148,163,184,0.45)" />
            <circle cx="80" cy="59" r="14" stroke={warm} />
            <polyline points="112,59 124,45 138,73 152,45 166,59" stroke={accent} strokeWidth="2.5" />
            <line x1="94" y1="59" x2="112" y2="59" />
            <line x1="166" y1="59" x2="192" y2="59" />
            <text x="120" y="108" fill="#94A3B8" fontSize="11" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono">Practical Circuit Topology</text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 240 120"
      className={`bg-[#09142B] rounded-lg border border-slate-800 ${className}`}
      role="img"
      aria-label={`${kind} schematic diagram`}
    >
      <defs>
        <pattern id={`grid-${kind}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="240" height="120" fill={`url(#grid-${kind})`} />
      {renderSymbol()}
    </svg>
  );
};
