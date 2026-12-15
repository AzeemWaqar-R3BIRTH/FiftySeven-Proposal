import { GROWTH_SERVICES, GrowthServiceNode, ServicePillarCategory } from '../data/proposalData';

export type StageFilterPreset = 'all' | ServicePillarCategory;

export interface StagePresetMeta {
  id: StageFilterPreset;
  label: string;
}

export const STAGE_FILTER_PRESETS: StagePresetMeta[] = [
  { id: 'all', label: 'All 8 Services' },
  { id: 'demand', label: 'Demand & Content' },
  { id: 'trust', label: 'Trust & Search' },
  { id: 'conversion', label: 'Conversion & Tracking' },
];

export interface ConduitEdge {
  fromId: string;
  toId: string;
}

export function filterServiceNodes(
  preset: StageFilterPreset,
  nodes: GrowthServiceNode[] = GROWTH_SERVICES,
): GrowthServiceNode[] {
  if (preset === 'all') return nodes;
  return nodes.filter((node) => node.categories.includes(preset));
}

export function isNodeActiveInPreset(node: GrowthServiceNode, preset: StageFilterPreset): boolean {
  if (preset === 'all') return true;
  return node.categories.includes(preset);
}

export function getUniqueConduitEdges(nodes: GrowthServiceNode[] = GROWTH_SERVICES): ConduitEdge[] {
  const seen = new Set<string>();
  const edges: ConduitEdge[] = [];
  for (const node of nodes) {
    for (const targetId of node.connectedTo) {
      const key = [node.id, targetId].sort().join('::');
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({ fromId: node.id, toId: targetId });
      }
    }
  }
  return edges;
}

export function computeNodeWorldPosition(
  node: GrowthServiceNode,
  explodeFactor: number,
): [number, number, number] {
  const safeExplode = Math.max(0, Math.min(1, explodeFactor));
  const radius = node.orbitRadius + safeExplode * 0.95;
  const x = Math.cos(node.orbitAngleRad) * radius;
  const z = Math.sin(node.orbitAngleRad) * radius;
  const y = node.orbitElevation + safeExplode * 0.55;
  return [x, y, z];
}

export interface Point2D {
  /** Normalized SVG coordinate in [0, 600] */
  x: number;
  /** Normalized SVG coordinate in [0, 600] */
  y: number;
  /** Percentage CSS left in [0, 100] */
  leftPct: number;
  /** Percentage CSS top in [0, 100] */
  topPct: number;
}

/**
 * Computes exact 2D radial coordinates for each of the 8 fashion growth stations
 * on a 600x600 couture blueprint canvas, starting cleanly at 12 o'clock (-PI/2)
 * and spacing evenly clockwise so touch targets never overlap on mobile or desktop.
 */
export function compute2DNodePosition(
  index: number,
  total: number = 8,
  spreadFactor: number = 0.25,
): Point2D {
  const safeTotal = Math.max(1, total);
  const safeSpread = Math.max(0, Math.min(1, spreadFactor));
  const angle = -Math.PI / 2 + (index / safeTotal) * Math.PI * 2;
  // Radius stays strictly inside [192, 224] on a 600x600 board (center 300,300)
  // so 48px-64px node buttons always stay inside [10%, 90%] with safe edge padding.
  const radius = 196 + safeSpread * 26;
  const x = Number((300 + Math.cos(angle) * radius).toFixed(2));
  const y = Number((300 + Math.sin(angle) * radius).toFixed(2));
  return {
    x,
    y,
    leftPct: Number(((x / 600) * 100).toFixed(2)),
    topPct: Number(((y / 600) * 100).toFixed(2)),
  };
}

/**
 * Computes a gentle inward-curved quadratic SVG path between two 2D blueprint nodes
 * so silk-thread conduit arcs weave gracefully around the central 57 couture crest.
 */
export function compute2DConduitPath(from: Point2D, to: Point2D): string {
  const midX = (from.x + to.x) * 0.5;
  const midY = (from.y + to.y) * 0.5;
  // Pull control point slightly toward canvas center (300, 300) for an architectural rosette arc
  const ctrlX = Number((midX + (300 - midX) * 0.38).toFixed(2));
  const ctrlY = Number((midY + (300 - midY) * 0.38).toFixed(2));
  return `M ${from.x} ${from.y} Q ${ctrlX} ${ctrlY} ${to.x} ${to.y}`;
}

