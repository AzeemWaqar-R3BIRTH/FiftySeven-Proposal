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
