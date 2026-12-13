import type { DiagramId } from '../../types/app';
import { renderAgendaDiagram } from './AgendaDiagrams';
import { renderConceptDiagram } from './ConceptDiagrams';
import { renderFrameworkDiagram } from './FrameworkDiagrams';

export const ALL_DIAGRAM_IDS: readonly DiagramId[] = [
  'IMG_VS_INFO',
  'ABSTRACT_VS_SCENE',
  'METAPHOR_BRIDGE',
  'FOUR_PART_BLUEPRINT',
  'MAP_BEFORE_DETAIL',
  'THREE_SHELVES',
  'INSIDER_BLACKOUT',
  'INSIDER_TRANSLATION',
  'CONNECTOR_SIGNPOST',
  'SUBTRACTION_PATH',
  'TALK_SHOW_ICEBERG',
  'REHACQ_AGENDA_FUNNEL',
  'PURPOSE_TYPES',
  'CRITERIA_TARGET',
  'DETOUR_RETURN_ANCHOR',
  'GOOD_VS_BAD_LANDING',
  'BEGINNER_ROADMAP',
  'LISTENER_LOAD_METER',
  'FW_3POINT_FLOW',
  'FW_LABELING_FLOW',
  'FW_EPISODE_FLOW',
  'FW_CAUSAL_FLOW',
  'FW_LAYER_FLOW',
  'FW_INTRO_FLOW',
  'STORYTELLER_IMPACT_MAP',
  'FILL_BRIDGE_VISUAL',
  'REWRITE_BEFORE_AFTER',
  'ORDER_FLOW_CHECK',
];

interface DiagramRendererProps {
  diagramId: DiagramId;
  compact?: boolean;
  caption?: string;
}

export function DiagramRenderer({
  diagramId,
  compact = false,
  caption,
}: DiagramRendererProps) {
  const content =
    renderConceptDiagram(diagramId) ??
    renderAgendaDiagram(diagramId) ??
    renderFrameworkDiagram(diagramId);

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-indigo-100 bg-white ${
        compact ? 'p-2.5' : 'p-3 sm:p-4'
      }`}
    >
      <svg
        viewBox="0 0 640 260"
        role="img"
        aria-label={caption ?? diagramId}
        className="h-auto w-full select-none"
      >
        <rect x="0" y="0" width="640" height="260" rx="12" fill="#FAFBFD" />
        {content}
      </svg>
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
