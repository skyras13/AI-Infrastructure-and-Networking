import {
  Objective,
  Term,
  Callout,
  Diagram,
  Resources,
  ResourceCard,
  Video,
  Stat,
  StatRow,
} from "./content";
import { Checkpoint, CheckItem } from "./content-client";
import {
  LeafSpineDiagram,
  SonicFlowDiagram,
  ScaleUpScaleOutDiagram,
  RdmaPathDiagram,
  OverlayUnderlayDiagram,
  DisaggStack,
} from "./diagrams";

/* Components available inside every .mdx lesson without importing them. */
export const mdxComponents = {
  Objective,
  Term,
  Callout,
  Diagram,
  Resources,
  ResourceCard,
  Video,
  Stat,
  StatRow,
  Checkpoint,
  CheckItem,
  LeafSpineDiagram,
  SonicFlowDiagram,
  ScaleUpScaleOutDiagram,
  RdmaPathDiagram,
  OverlayUnderlayDiagram,
  DisaggStack,
};
