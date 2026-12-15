import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  Volume2,
  VolumeX,
  Layers,
  ChevronLeft,
  ChevronRight,
  Film,
  Store,
  Compass,
  Filter,
  MessageCircle,
  Crown,
  Shirt,
  BarChart3,
} from 'lucide-react';
import { GROWTH_SERVICES, GrowthServiceNode } from '../data/proposalData';
import { audioEngine } from '../utils/audioEngine';
import {
  STAGE_FILTER_PRESETS,
  StageFilterPreset,
  compute2DConduitPath,
  compute2DNodePosition,
  getUniqueConduitEdges,
  isNodeActiveInPreset,
} from '../utils/orbitalGraph';

interface GrowthArchitecture3DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const STATION_ICONS = [
  Film,
  Store,
  Compass,
  Filter,
  MessageCircle,
  Crown,
  Shirt,
  BarChart3,
];

export const GrowthArchitecture3D: React.FC<GrowthArchitecture3DProps> = ({
  soundEnabled,
  onToggleSound,
}) => {
  const [preset, setPreset] = useState<StageFilterPreset>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_SERVICES[0].id);
  const [spreadLevel, setSpreadLevel] = useState<number>(0.35);

  const selectedIndex = useMemo(
    () => Math.max(0, GROWTH_SERVICES.findIndex((s) => s.id === selectedId)),
    [selectedId],
  );

  const selectedService: GrowthServiceNode = GROWTH_SERVICES[selectedIndex] ?? GROWTH_SERVICES[0];

  const selectService = (node: GrowthServiceNode) => {
    setSelectedId(node.id);
    const idx = GROWTH_SERVICES.findIndex((s) => s.id === node.id);
    if (soundEnabled && idx >= 0) {
      audioEngine.playServiceChord(idx);
    }
  };

  const stepSelection = (direction: -1 | 1) => {
    const activeList = GROWTH_SERVICES.filter((s) => isNodeActiveInPreset(s, preset));
    const list = activeList.length > 0 ? activeList : GROWTH_SERVICES;
    const currentPos = list.findIndex((s) => s.id === selectedService.id);
    const nextPos = (currentPos + direction + list.length) % list.length;
    selectService(list[nextPos]);
  };

  const handlePresetChange = (nextPreset: StageFilterPreset) => {
    setPreset(nextPreset);
    const matching = GROWTH_SERVICES.find((s) => isNodeActiveInPreset(s, nextPreset));
    if (matching && !isNodeActiveInPreset(selectedService, nextPreset)) {
      setSelectedId(matching.id);
    }
    if (soundEnabled) {
      audioEngine.playUiSelectTick();
    }
  };

  const handleResetView = () => {
    setPreset('all');
    setSpreadLevel(0.35);
    setSelectedId(GROWTH_SERVICES[0].id);
    if (soundEnabled) {
      audioEngine.playUiSelectTick();
    }
  };

  // Precompute 2D coordinates and curved silk-thread conduit arcs
  const nodePositions = useMemo(() => {
    const map = new Map<string, ReturnType<typeof compute2DNodePosition>>();
    GROWTH_SERVICES.forEach((svc, idx) => {
      map.set(svc.id, compute2DNodePosition(idx, GROWTH_SERVICES.length, spreadLevel));
    });
    return map;
  }, [spreadLevel]);

  const edges = useMemo(() => getUniqueConduitEdges(GROWTH_SERVICES), []);

  const orbitRadiusSvg = 196 + spreadLevel * 26;
  const outerOctagonRadius = orbitRadiusSvg + 34;
  const octagonPoints = useMemo(() => {
    return Array.from({ length: 8 }, (_, idx) => {
      const a = -Math.PI / 2 + (idx / 8) * Math.PI * 2 + Math.PI / 8;
      const x = (300 + Math.cos(a) * outerOctagonRadius).toFixed(1);
      const y = (300 + Math.sin(a) * outerOctagonRadius).toFixed(1);
      return `${x},${y}`;
    }).join(' ');
  }, [outerOctagonRadius]);

  const innerOctagonPoints = useMemo(() => {
    const r = 104 + spreadLevel * 8;
    return Array.from({ length: 8 }, (_, idx) => {
      const a = -Math.PI / 2 + (idx / 8) * Math.PI * 2 + Math.PI / 8;
      const x = (300 + Math.cos(a) * r).toFixed(1);
      const y = (300 + Math.sin(a) * r).toFixed(1);
      return `${x},${y}`;
    }).join(' ');
  }, [spreadLevel]);

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Stage Filter Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5C6A0]/20 pb-4 sm:gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Couture growth blueprint filter presets"
        >
          {STAGE_FILTER_PRESETS.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handlePresetChange(item.id)}
                className={`min-h-[40px] touch-manipulation px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] transition-colors sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.12em] whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FFCA28] text-[#093B32]'
                    : 'border border-[#E5C6A0]/30 text-[#E5C6A0] hover:border-[#FAF8F4] hover:text-[#FAF8F4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-[11px] text-[#E5C6A0] sm:text-xs">
            Tap any station on the 2D blueprint to inspect
          </span>
        </div>
      </div>

      {/* Main 2D Couture Architectural Blueprint + Inspector Split */}
      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive 2D Couture Blueprint Panel */}
        <div className="flex min-w-0 flex-col border border-[#E5C6A0]/25 bg-[#072E27] lg:col-span-7">
          {/* Active Station Main Heading Display directly inside the interactive stage */}
          <div
            data-testid="active-station-banner"
            className="flex items-center justify-between gap-3 border-b border-[#E5C6A0]/20 bg-[#062620] px-4 py-3.5 sm:px-5 sm:py-4"
          >
            <div className="min-w-0">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#FFCA28]">
                Station {selectedService.index} · {selectedService.classification}
              </p>
              <h3
                data-testid="interactive-main-heading"
                className="font-display mt-1 text-lg leading-snug font-semibold text-[#FAF8F4] sm:text-2xl"
              >
                {selectedService.title}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepSelection(-1)}
                aria-label="Previous growth station"
                className="inline-flex h-11 w-11 touch-manipulation items-center justify-center border border-[#E5C6A0]/30 bg-[#072E27] text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepSelection(1)}
                aria-label="Next growth station"
                className="inline-flex h-11 w-11 touch-manipulation items-center justify-center border border-[#E5C6A0]/30 bg-[#072E27] text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 2D Vector Rosette & Interactive Touch Node Stage */}
          <div
            data-testid="chapter04-blueprint-stage"
            className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-5 sm:px-6 sm:py-6"
          >
            <div className="relative aspect-square w-full max-w-[440px] sm:max-w-[500px]">
              {/* Crisp 2D Architectural Couture Vector Backdrop */}
              <svg
                viewBox="0 0 600 600"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="atelierGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFCA28" stopOpacity="0.18" />
                    <stop offset="55%" stopColor="#0E4B40" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#072E27" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle central luminance */}
                <circle cx="300" cy="300" r="265" fill="url(#atelierGlow)" />

                {/* Fine architectural crosshair & tailoring seam guidelines */}
                <line x1="300" y1="24" x2="300" y2="576" stroke="#E5C6A0" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="24" y1="300" x2="576" y2="300" stroke="#E5C6A0" strokeOpacity="0.1" strokeWidth="1" />
                <line x1="95" y1="95" x2="505" y2="505" stroke="#E5C6A0" strokeOpacity="0.08" strokeWidth="1" />
                <line x1="505" y1="95" x2="95" y2="505" stroke="#E5C6A0" strokeOpacity="0.08" strokeWidth="1" />

                {/* Outer Architectural Couture Octagon Frame */}
                <polygon
                  points={octagonPoints}
                  fill="none"
                  stroke="#E5C6A0"
                  strokeOpacity="0.22"
                  strokeWidth="1.25"
                />

                {/* Orbital Runway Track Ring */}
                <circle
                  cx="300"
                  cy="300"
                  r={orbitRadiusSvg}
                  fill="none"
                  stroke="#E5C6A0"
                  strokeOpacity="0.34"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />

                {/* Curved Silk Thread Conduit Arcs Connecting Linked Services (Behind Center Medallion) */}
                {edges.map((edge) => {
                  const fromPt = nodePositions.get(edge.fromId);
                  const toPt = nodePositions.get(edge.toId);
                  if (!fromPt || !toPt) return null;

                  const isConnectedToSelected =
                    edge.fromId === selectedService.id || edge.toId === selectedService.id;
                  const fromSvc = GROWTH_SERVICES.find((s) => s.id === edge.fromId);
                  const toSvc = GROWTH_SERVICES.find((s) => s.id === edge.toId);
                  const bothActive =
                    !!fromSvc &&
                    !!toSvc &&
                    isNodeActiveInPreset(fromSvc, preset) &&
                    isNodeActiveInPreset(toSvc, preset);

                  return (
                    <path
                      key={`${edge.fromId}-${edge.toId}`}
                      d={compute2DConduitPath(fromPt, toPt)}
                      fill="none"
                      stroke={isConnectedToSelected ? '#FFCA28' : '#E5C6A0'}
                      strokeOpacity={isConnectedToSelected ? 0.9 : bothActive ? 0.24 : 0.08}
                      strokeWidth={isConnectedToSelected ? 2.25 : 1.15}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Active Radial Anchor Beam from Center 57 Hub to Selected Node */}
                {(() => {
                  const activePt = nodePositions.get(selectedService.id);
                  if (!activePt) return null;
                  return (
                    <line
                      x1="300"
                      y1="300"
                      x2={activePt.x}
                      y2={activePt.y}
                      stroke="#FFCA28"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      strokeDasharray="3 4"
                    />
                  );
                })()}

                {/* Inner Atelier Medallion Octagon + Ring (Sits cleanly above conduit threads) */}
                <polygon
                  points={innerOctagonPoints}
                  fill="#062620"
                  fillOpacity="0.97"
                  stroke="#FFCA28"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                />
                <circle
                  cx="300"
                  cy="300"
                  r={88 + spreadLevel * 6}
                  fill="none"
                  stroke="#E5C6A0"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />

                {/* Subtle 2D Haute Couture Silhouette Emblem behind Center 57 Medallion */}
                <g opacity="0.22" stroke="#FFCA28" fill="none" strokeWidth="1.4">
                  <path d="M300 232 C292 246 286 258 289 272 C292 282 288 292 276 312 C266 328 260 348 258 364 L342 364 C340 348 334 328 324 312 C312 292 308 282 311 272 C314 258 308 246 300 232 Z" />
                  <line x1="286" y1="286" x2="314" y2="286" />
                </g>
              </svg>

              {/* Center Couture Hub Display (Shows 57 Crest + Active Station Heading Summary) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 flex h-[31%] w-[31%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-2 text-center"
              >
                <span className="font-mono-tabular text-[10px] font-semibold tracking-[0.18em] text-[#FFCA28] uppercase sm:text-[11px]">
                  FIFTY SEVEN
                </span>
                <span className="font-display mt-0.5 text-2xl leading-none font-semibold text-[#FAF8F4] sm:text-3xl">
                  {selectedService.index}
                </span>
                <span className="mt-1 line-clamp-2 max-w-[110px] text-[10px] leading-tight font-medium text-[#E5C6A0] sm:max-w-[130px] sm:text-xs">
                  {selectedService.shortLabel}
                </span>
              </div>

              {/* 8 Native Interactive HTML Touch Buttons around the 2D Couture Shape */}
              {GROWTH_SERVICES.map((svc, idx) => {
                const pos = nodePositions.get(svc.id);
                if (!pos) return null;
                const Icon = STATION_ICONS[idx % STATION_ICONS.length];
                const isSelected = svc.id === selectedService.id;
                const isActive = isNodeActiveInPreset(svc, preset);
                const isLinked = selectedService.connectedTo.includes(svc.id);

                return (
                  <button
                    key={svc.id}
                    type="button"
                    data-testid={`blueprint-node-${svc.index}`}
                    aria-pressed={isSelected}
                    aria-label={`Station ${svc.index}: ${svc.title}`}
                    onClick={() => selectService(svc)}
                    style={{
                      left: `${pos.leftPct}%`,
                      top: `${pos.topPct}%`,
                    }}
                    className={`group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center touch-manipulation select-none transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA28] active:scale-95 ${
                      isSelected ? 'z-20 scale-105' : isActive ? 'z-10 hover:scale-105' : 'z-0 opacity-45 hover:opacity-80'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 flex-col items-center justify-center border transition-colors sm:h-14 sm:w-14 ${
                        isSelected
                          ? 'border-[#FFCA28] bg-[#FFCA28] text-[#093B32] shadow-[0_0_0_4px_rgba(255,202,40,0.22)]'
                          : isLinked
                          ? 'border-[#FFCA28]/75 bg-[#0A3F35] text-[#FAF8F4] group-hover:border-[#FFCA28]'
                          : 'border-[#E5C6A0]/40 bg-[#062620] text-[#E5C6A0] group-hover:border-[#FFCA28] group-hover:text-[#FAF8F4]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span className="font-mono-tabular mt-0.5 text-[10px] leading-none font-bold sm:text-[11px]">
                        {svc.index}
                      </span>
                    </span>

                    <span
                      className={`mt-1 hidden max-w-[124px] whitespace-nowrap bg-[#062620]/95 px-1.5 py-0.5 text-[10px] font-medium tracking-wide sm:block ${
                        isSelected
                          ? 'text-[#FFCA28]'
                          : isLinked
                          ? 'text-[#FAF8F4]'
                          : 'text-[#E5C6A0]/85'
                      }`}
                    >
                      {svc.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Solid Bottom Control Dock */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5C6A0]/20 bg-[#062620] px-3.5 py-3 sm:gap-4 sm:px-4">
            <label className="flex min-w-[160px] flex-1 items-center gap-2.5 text-xs text-[#E5C6A0] sm:min-w-[200px] sm:gap-3">
              <Layers className="h-4 w-4 shrink-0 text-[#FFCA28]" />
              <span className="whitespace-nowrap">Blueprint Spread</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={spreadLevel}
                onChange={(e) => setSpreadLevel(Number(e.target.value))}
                aria-label="Blueprint ring spread"
                className="h-1.5 w-full accent-[#FFCA28]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex min-h-[40px] touch-manipulation items-center gap-1.5 border border-[#E5C6A0]/30 px-2.5 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:px-3 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset View</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute interactive audio' : 'Enable interactive audio'}
                className="inline-flex min-h-[40px] touch-manipulation items-center gap-1.5 border border-[#E5C6A0]/30 px-2.5 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:px-3 whitespace-nowrap shrink-0"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#FFCA28]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Structured Service Inspector Panel (Zero Prices in Chapter 04) */}
        <div className="flex min-w-0 flex-col justify-between border border-[#E5C6A0]/25 bg-[#072E27] p-4 sm:p-6 lg:col-span-5">
          <div>
            {/* Quick Station Selector Strip (44px+ Mobile Touch Targets) */}
            <div className="mb-5 grid grid-cols-4 gap-1.5 sm:grid-cols-8 lg:grid-cols-4">
              {GROWTH_SERVICES.map((svc) => {
                const isSelected = svc.id === selectedService.id;
                const isInPreset = isNodeActiveInPreset(svc, preset);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => selectService(svc)}
                    className={`min-h-[44px] touch-manipulation px-2 py-1.5 font-mono-tabular text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#FFCA28] text-[#093B32]'
                        : isInPreset
                        ? 'border border-[#E5C6A0]/35 text-[#FAF8F4] hover:border-[#FFCA28]'
                        : 'border border-[#E5C6A0]/15 text-[#E5C6A0]/45 hover:text-[#E5C6A0]'
                    }`}
                  >
                    {svc.index}
                  </button>
                );
              })}
            </div>

            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#FFCA28]">
              Station {selectedService.index} · {selectedService.classification}
            </p>
            <h3 className="font-display mt-2 text-xl leading-snug text-[#FAF8F4] sm:text-2xl">
              {selectedService.title}
            </h3>

            <dl className="mt-5 space-y-4 border-t border-[#E5C6A0]/20 pt-5 text-sm sm:mt-6 sm:space-y-5">
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Problem Solved
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FAF8F4]/90">
                  {selectedService.problemSolved}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Execution Architecture
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FAF8F4]/90">
                  {selectedService.execution}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E5C6A0]">
                  Commercial Outcome
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#FFCA28]">
                  {selectedService.commercialOutcome}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 border-t border-[#E5C6A0]/20 pt-4">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#E5C6A0]">
              Connected Stations
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedService.connectedTo.map((id) => {
                const target = GROWTH_SERVICES.find((s) => s.id === id);
                if (!target) return null;
                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => selectService(target)}
                    className="inline-flex min-h-[38px] touch-manipulation items-center gap-1.5 border border-[#E5C6A0]/30 bg-[#062620] px-3 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28]"
                  >
                    <span className="font-mono-tabular text-[#FFCA28]">{target.index}</span>
                    <span>{target.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
