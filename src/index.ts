// Components
export {
  TeethSelector,
  TeethChart,
  useTeethSelectorContext,
} from "./components/teeth-selector";
export { TeethPreview } from "./components/teeth-preview";

// Data & Utilities
export {
  teethData,
  adjacentTeethPairs,
  getTeethInRange,
  parseTeethSelection,
  formatTeethSelection,
  sameSide,
} from "./lib/teeth";

// Types
export type { Tooth } from "./lib/teeth";
export type {
  TeethSelectorProps,
  TeethSelectorState,
  TeethSelectorRenderProps,
  TeethChartProps,
  TeethPreviewProps,
  ToothRenderProps,
  BridgeRenderProps,
} from "./lib/types";
