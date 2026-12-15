import React from 'react';
import {
  ComponentResult,
  getResistorColorBands,
  SimComponent,
} from '../utils/circuitEngine';

interface RealCircuitComponentSvgProps {
  comp: SimComponent;
  viewMode: 'physical' | 'schematic';
  isSelected: boolean;
  result?: ComponentResult;
  onToggleSwitch?: (compId: string) => void;
}

export function getComponentTypeName(type: SimComponent['type']): string {
  switch (type) {
    case 'dc-source':
      return 'DC Supply';
    case 'resistor':
      return 'Resistor';
    case 'capacitor':
      return 'Capacitor';
    case 'inductor':
      return 'Inductor';
    case 'diode':
      return 'Diode';
    case 'led':
      return 'LED';
    case 'lamp':
      return 'Lamp';
    case 'npn-bjt':
      return 'NPN Transistor';
    case 'switch':
      return 'Switch';
    case 'ammeter':
      return 'Ammeter';
    case 'voltmeter':
      return 'Voltmeter';
    case 'ground':
      return 'Ground';
  }
}

const LED_PALETTE = {
  red: { body: '#DC2626', glow: 'rgba(239, 68, 68, 0.75)', core: '#FCA5A5' },
  green: { body: '#16A34A', glow: 'rgba(34, 197, 94, 0.75)', core: '#86EFAC' },
  blue: { body: '#2563EB', glow: 'rgba(59, 130, 246, 0.8)', core: '#93C5FD' },
  amber: { body: '#D97706', glow: 'rgba(245, 158, 11, 0.78)', core: '#FDE68A' },
};

export const RealCircuitComponentSvg: React.FC<RealCircuitComponentSvgProps> = ({
  comp,
  viewMode,
  isSelected,
  result,
  onToggleSwitch,
}) => {
  const rot = comp.rotation || 0;
  const currentMa = result ? result.currentAmps * 1000 : 0;

  // Render realistic physical components or standard IEC schematic symbols
  const renderGraphic = () => {
    if (comp.type === 'ground') {
      return (
        <g>
          <line x1="0" y1="-18" x2="0" y2="0" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="-14" y1="0" x2="14" y2="0" stroke={viewMode === 'physical' ? '#D97706' : '#38BDF8'} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="-9" y1="6" x2="9" y2="6" stroke={viewMode === 'physical' ? '#D97706' : '#38BDF8'} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="-4" y1="12" x2="4" y2="12" stroke={viewMode === 'physical' ? '#D97706' : '#38BDF8'} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    }

    if (viewMode === 'schematic') {
      switch (comp.type) {
        case 'dc-source':
          return (
            <g>
              <line x1="-44" y1="0" x2="-8" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <line x1="8" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <line x1="-8" y1="-18" x2="-8" y2="18" stroke="#38BDF8" strokeWidth="3" />
              <line x1="0" y1="-9" x2="0" y2="9" stroke="#FBBF24" strokeWidth="2.5" />
              <line x1="8" y1="-18" x2="8" y2="18" stroke="#38BDF8" strokeWidth="3" />
              <line x1="15" y1="-9" x2="15" y2="9" stroke="#FBBF24" strokeWidth="2.5" />
              <text x="-20" y="-12" fill="#FCA5A5" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">+</text>
            </g>
          );
        case 'resistor':
          return (
            <g>
              <line x1="-44" y1="0" x2="-24" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <polyline
                points="-24,0 -19,-10 -11,10 -3,-10 5,10 13,-10 21,10 24,0"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <line x1="24" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
            </g>
          );
        case 'capacitor':
          return (
            <g>
              <line x1="-44" y1="0" x2="-6" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <line x1="-6" y1="-16" x2="-6" y2="16" stroke="#38BDF8" strokeWidth="3" />
              <line x1="6" y1="-16" x2="6" y2="16" stroke="#38BDF8" strokeWidth="3" />
              <line x1="6" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <text x="-18" y="-10" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono">+</text>
            </g>
          );
        case 'inductor':
          return (
            <g>
              <line x1="-44" y1="0" x2="-24" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <path
                d="M -24 0 C -24 -14, -12 -14, -12 0 C -12 -14, 0 -14, 0 0 C 0 -14, 12 -14, 12 0 C 12 -14, 24 -14, 24 0"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
              <line x1="24" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
            </g>
          );
        case 'diode':
        case 'led': {
          const lit = comp.type === 'led' && currentMa >= 1.5;
          const ledPal = LED_PALETTE[comp.ledColor || 'red'];
          return (
            <g>
              <line x1="-44" y1="0" x2="-12" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <polygon
                points="-12,-14 -12,14 12,0"
                fill={lit ? ledPal.glow : 'rgba(56,189,248,0.18)'}
                stroke={lit ? ledPal.core : '#38BDF8'}
                strokeWidth="2.2"
              />
              <line x1="12" y1="-14" x2="12" y2="14" stroke={lit ? ledPal.core : '#38BDF8'} strokeWidth="2.8" />
              <line x1="12" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
              {comp.type === 'led' && (
                <g stroke={lit ? '#FDE047' : '#94A3B8'} strokeWidth="1.6">
                  <line x1="-2" y1="-16" x2="8" y2="-26" />
                  <polyline points="3,-26 8,-26 8,-21" fill="none" />
                  <line x1="8" y1="-14" x2="18" y2="-24" />
                  <polyline points="13,-24 18,-24 18,-19" fill="none" />
                </g>
              )}
            </g>
          );
        }
        case 'lamp': {
          const pwr = result?.powerWatts ?? 0;
          const glowOpacity = Math.min(0.95, pwr / 1.2);
          return (
            <g>
              <line x1="-44" y1="0" x2="-16" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <circle
                cx="0"
                cy="0"
                r="16"
                fill={pwr > 0.05 ? `rgba(251, 191, 36, ${glowOpacity * 0.45})` : '#0F1E3D'}
                stroke={pwr > 0.05 ? '#FBBF24' : '#38BDF8'}
                strokeWidth="2.2"
              />
              <line x1="-11" y1="-11" x2="11" y2="11" stroke={pwr > 0.05 ? '#FDE68A' : '#38BDF8'} strokeWidth="2" />
              <line x1="-11" y1="11" x2="11" y2="-11" stroke={pwr > 0.05 ? '#FDE68A' : '#38BDF8'} strokeWidth="2" />
              <line x1="16" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
            </g>
          );
        }
        case 'npn-bjt':
          return (
            <g>
              <circle cx="4" cy="0" r="24" fill="rgba(15, 30, 61, 0.7)" stroke="#64748B" strokeWidth="1.5" />
              <line x1="-40" y1="0" x2="-6" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <line x1="-6" y1="-14" x2="-6" y2="14" stroke="#38BDF8" strokeWidth="3" />
              <line x1="-6" y1="-6" x2="24" y2="-22" stroke="#94A3B8" strokeWidth="2" />
              <line x1="24" y1="-22" x2="24" y2="-32" stroke="#94A3B8" strokeWidth="2" />
              <line x1="-6" y1="6" x2="24" y2="22" stroke="#94A3B8" strokeWidth="2" />
              <line x1="24" y1="22" x2="24" y2="32" stroke="#94A3B8" strokeWidth="2" />
              <polygon points="15,12 22,21 10,20" fill="#FBBF24" />
            </g>
          );
        case 'switch': {
          const closed = comp.value >= 0.5;
          return (
            <g
              onClick={(e) => {
                if (onToggleSwitch) {
                  e.stopPropagation();
                  onToggleSwitch(comp.id);
                }
              }}
              className="cursor-pointer"
            >
              <rect x="-26" y="-22" width="52" height="32" fill="transparent" />
              <line x1="-44" y1="0" x2="-18" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <circle cx="-18" cy="0" r="3.5" fill="#38BDF8" />
              <line
                x1="-18"
                y1="0"
                x2="18"
                y2={closed ? 0 : -18}
                stroke={closed ? '#34D399' : '#FBBF24'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="18" cy="0" r="3.5" fill="#38BDF8" />
              <line x1="18" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
            </g>
          );
        }
        case 'ammeter':
        case 'voltmeter': {
          const isAmp = comp.type === 'ammeter';
          return (
            <g>
              <line x1="-44" y1="0" x2="-18" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <circle cx="0" cy="0" r="18" fill="#0F1E3D" stroke={isAmp ? '#38BDF8' : '#FBBF24'} strokeWidth="2.2" />
              <line x1="18" y1="0" x2="44" y2="0" stroke="#94A3B8" strokeWidth="2" />
              <text x="0" y="5" fill="#F8FAFC" fontSize="14" fontWeight="700" textAnchor="middle" fontFamily="Outfit">
                {isAmp ? 'A' : 'V'}
              </text>
            </g>
          );
        }
      }
    }

    // PHYSICAL REALISTIC LAB COMPONENTS
    switch (comp.type) {
      case 'dc-source':
        return (
          <g>
            <line x1="-44" y1="0" x2="-28" y2="0" stroke="#EF4444" strokeWidth="3" />
            <line x1="28" y1="0" x2="44" y2="0" stroke="#334155" strokeWidth="3" />
            {/* Power Supply / Battery Casing */}
            <rect x="-28" y="-22" width="56" height="44" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
            <rect x="-28" y="-22" width="14" height="44" rx="4" fill="#B91C1C" />
            {/* Binding Posts */}
            <circle cx="-24" cy="0" r="4.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1" />
            <circle cx="24" cy="0" r="4.5" fill="#0F172A" stroke="#64748B" strokeWidth="1.2" />
            {/* Digital Readout */}
            <rect x="-10" y="-13" width="30" height="16" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="5" y="-2" fill="#38BDF8" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              {comp.value}V
            </text>
            <text x="5" y="15" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="Plus Jakarta Sans">
              DC PSU
            </text>
          </g>
        );

      case 'resistor': {
        const bands = getResistorColorBands(comp.value);
        return (
          <g>
            {/* Tinned copper leads */}
            <line x1="-44" y1="0" x2="-24" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="24" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Ceramic dumbbell resistor body */}
            <rect x="-25" y="-10" width="50" height="20" rx="7" fill="#E7D3B0" stroke="#B49A70" strokeWidth="1.2" />
            <rect x="-25" y="-11" width="10" height="22" rx="4" fill="#DEC49A" />
            <rect x="15" y="-11" width="10" height="22" rx="4" fill="#DEC49A" />
            {/* 4 Dynamic IEC Color Bands */}
            <rect x="-15" y="-10" width="4.5" height="20" fill={bands[0]} />
            <rect x="-6" y="-10" width="4.5" height="20" fill={bands[1]} />
            <rect x="3" y="-10" width="4.5" height="20" fill={bands[2]} />
            <rect x="13" y="-10" width="3.5" height="20" fill={bands[3]} />
          </g>
        );
      }

      case 'capacitor':
        return (
          <g>
            <line x1="-44" y1="0" x2="-18" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="18" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Cylindrical Electrolytic Capacitor Can */}
            <rect x="-18" y="-16" width="36" height="32" rx="5" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.2" />
            {/* Negative Cathode Stripe */}
            <rect x="6" y="-16" width="8" height="32" fill="#CBD5E1" />
            <text x="10" y="-4" fill="#1E293B" fontSize="9" fontWeight="700" textAnchor="middle">−</text>
            <text x="10" y="9" fill="#1E293B" fontSize="9" fontWeight="700" textAnchor="middle">−</text>
            <text x="-6" y="3" fill="#EFF6FF" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="JetBrains Mono">
              {comp.value}µF
            </text>
          </g>
        );

      case 'inductor':
        return (
          <g>
            <line x1="-44" y1="0" x2="-24" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="24" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Ferrite Core */}
            <rect x="-24" y="-8" width="48" height="16" rx="3" fill="#334155" stroke="#475569" />
            {/* Copper Windings */}
            {[-18, -11, -4, 3, 10, 17].map((cx) => (
              <rect key={cx} x={cx} y="-12" width="4.5" height="24" rx="2" fill="#D97706" stroke="#F59E0B" strokeWidth="0.6" />
            ))}
          </g>
        );

      case 'diode':
        return (
          <g>
            <line x1="-44" y1="0" x2="-18" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="18" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* DO-41 Black Epoxy Package */}
            <rect x="-18" y="-10" width="36" height="20" rx="3" fill="#0F172A" stroke="#475569" strokeWidth="1.2" />
            {/* Silver Cathode Band */}
            <rect x="8" y="-10" width="6" height="20" fill="#E2E8F0" />
            <text x="-4" y="3" fill="#94A3B8" fontSize="7.5" textAnchor="middle" fontFamily="JetBrains Mono">1N4007</text>
          </g>
        );

      case 'led': {
        const pal = LED_PALETTE[comp.ledColor || 'red'];
        const intensity = Math.min(1, Math.max(0, (currentMa - 1) / 18));
        const overCurrent = currentMa > 30;
        return (
          <g>
            <line x1="-44" y1="0" x2="-14" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="14" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Radial Light Glow */}
            {intensity > 0.05 && (
              <circle cx="0" cy="0" r={18 + intensity * 14} fill={pal.glow} opacity={0.35 + intensity * 0.45} />
            )}
            {/* Translucent Dome Body */}
            <circle cx="0" cy="0" r="14" fill={intensity > 0.05 ? pal.core : pal.body} stroke={overCurrent ? '#FDE047' : '#E2E8F0'} strokeWidth={overCurrent ? '2.5' : '1.2'} />
            {/* Cathode Flat Flange & Inner Cup */}
            <rect x="10" y="-13" width="4" height="26" rx="1" fill="#94A3B8" />
            <circle cx="-2" cy="-2" r="4" fill="rgba(255,255,255,0.45)" />
          </g>
        );
      }

      case 'lamp': {
        const pwr = result?.powerWatts ?? 0;
        const glow = Math.min(1, pwr / 1.2);
        return (
          <g>
            <line x1="-44" y1="0" x2="-16" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="16" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {glow > 0.05 && (
              <circle cx="0" cy="0" r={20 + glow * 14} fill="rgba(251, 191, 36, 0.55)" opacity={glow} />
            )}
            {/* Brass Screw Collar */}
            <rect x="-18" y="-7" width="8" height="14" rx="2" fill="#D97706" />
            <rect x="10" y="-7" width="8" height="14" rx="2" fill="#D97706" />
            {/* Glass Globe */}
            <circle
              cx="0"
              cy="0"
              r="14"
              fill={glow > 0.05 ? `rgba(254, 240, 138, ${0.35 + glow * 0.65})` : 'rgba(148, 163, 184, 0.18)'}
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Tungsten Filament */}
            <polyline
              points="-8,3 -4,-5 0,4 4,-5 8,3"
              fill="none"
              stroke={glow > 0.05 ? '#F59E0B' : '#94A3B8'}
              strokeWidth="2"
            />
          </g>
        );
      }

      case 'npn-bjt':
        return (
          <g>
            {/* Base, Collector, Emitter Pins */}
            <line x1="-40" y1="0" x2="-10" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <polyline points="2,-10 24,-22 24,-32" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
            <polyline points="2,10 24,22 24,32" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* TO-92 Plastic Body */}
            <path d="M -12 -16 L 6 -16 A 14 16 0 0 1 6 16 L -12 16 Z" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
            <text x="-2" y="3" fill="#94A3B8" fontSize="8" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">NPN</text>
            <text x="-22" y="-6" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono">B</text>
            <text x="29" y="-22" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono">C</text>
            <text x="29" y="26" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono">E</text>
          </g>
        );

      case 'switch': {
        const closed = comp.value >= 0.5;
        return (
          <g
            onClick={(e) => {
              if (onToggleSwitch) {
                e.stopPropagation();
                onToggleSwitch(comp.id);
              }
            }}
            className="cursor-pointer"
          >
            <rect x="-32" y="-26" width="64" height="44" fill="transparent" />
            <line x1="-44" y1="0" x2="-22" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="22" y1="0" x2="44" y2="0" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Insulator Base */}
            <rect x="-24" y="-6" width="48" height="16" rx="3" fill="#1E293B" stroke="#475569" />
            {/* Brass Terminals */}
            <circle cx="-18" cy="0" r="4" fill="#D97706" />
            <circle cx="18" cy="0" r="4" fill="#D97706" />
            {/* Knife Blade Lever */}
            <line
              x1="-18"
              y1="0"
              x2="18"
              y2={closed ? 0 : -19}
              stroke="#F59E0B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={closed ? 18 : 18} cy={closed ? 0 : -19} r="4.5" fill={closed ? '#10B981' : '#EF4444'} />
          </g>
        );
      }

      case 'ammeter':
      case 'voltmeter': {
        const isAmp = comp.type === 'ammeter';
        const valStr = result
          ? isAmp
            ? Math.abs(result.currentAmps) >= 1
              ? `${result.currentAmps.toFixed(2)}A`
              : `${(result.currentAmps * 1000).toFixed(1)}mA`
            : `${Math.abs(result.voltageDrop).toFixed(2)}V`
          : isAmp
            ? '0.0mA'
            : '0.00V';

        return (
          <g>
            <line x1="-44" y1="0" x2="-24" y2="0" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="24" y1="0" x2="44" y2="0" stroke="#334155" strokeWidth="2.5" />
            {/* Multimeter Housing */}
            <rect x="-26" y="-22" width="52" height="44" rx="6" fill={isAmp ? '#0284C7' : '#EAB308'} stroke="#0F172A" strokeWidth="1.5" />
            {/* LCD Screen */}
            <rect x="-21" y="-17" width="42" height="19" rx="3" fill="#0F172A" />
            <text x="0" y="-4" fill="#38BDF8" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="JetBrains Mono">
              {valStr}
            </text>
            <text x="0" y="15" fill="#0F172A" fontSize="8" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans">
              {isAmp ? 'AMMETER' : 'VOLTMETER'}
            </text>
          </g>
        );
      }
    }
  };

  return (
    <g transform={`translate(${comp.x}, ${comp.y})`}>
      {isSelected && (
        <rect
          x="-46"
          y="-34"
          width="92"
          height="68"
          rx="8"
          fill="rgba(56, 189, 248, 0.08)"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      )}
      <g transform={`rotate(${rot})`}>{renderGraphic()}</g>
      <text
        x="0"
        y={comp.type === 'ground' ? 24 : rot % 180 === 90 ? 46 : 36}
        fill="#E2E8F0"
        fontSize="10"
        fontWeight="600"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        className="pointer-events-none"
      >
        {comp.label} · {getComponentTypeName(comp.type)}
      </text>
    </g>
  );
};
