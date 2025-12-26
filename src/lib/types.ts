import type { Tooth } from "./teeth";

/* -------------------------------------------------------------------------------------------------
 * TeethSelector Types
 * -----------------------------------------------------------------------------------------------*/

export interface TeethSelectorState {
  selectedTeeth: number[];
  bridges: number[][];
}

export interface TeethSelectorRenderProps extends TeethSelectorState {
  /** Toggle a tooth's selection state */
  toggleTooth: (toothId: number) => void;
  /** Toggle a bridge between two teeth */
  toggleBridge: (fromId: number, toId: number) => void;
  /** Select all upper teeth with bridges */
  selectUpper: () => void;
  /** Select all lower teeth with bridges */
  selectLower: () => void;
  /** Select a range of teeth with bridges */
  selectRange: (teethIds: number[]) => void;
  /** Clear all selections */
  clearAll: () => void;
  /** Check if a tooth is selected */
  isSelected: (toothId: number) => boolean;
  /** Check if a bridge exists between two teeth */
  hasBridge: (fromId: number, toId: number) => boolean;
  /** Get sorted selected teeth data */
  getSelectedTeethData: () => Tooth[];
}

export interface TeethSelectorProps {
  /** Initial selected teeth IDs */
  defaultSelectedTeeth?: number[];
  /** Initial bridges as pairs of tooth IDs */
  defaultBridges?: number[][];
  /** Controlled selected teeth */
  selectedTeeth?: number[];
  /** Controlled bridges */
  bridges?: number[][];
  /** Callback when selection changes */
  onSelectionChange?: (selectedTeeth: Tooth[]) => void;
  /** Callback when bridges change */
  onBridgeChange?: (bridges: number[][]) => void;
  /** Unified callback for any change */
  onChange?: (selectedTeeth: Tooth[], bridges: number[][]) => void;
  /** Render function receiving state and actions */
  children: (props: TeethSelectorRenderProps) => React.ReactNode;
}

/* -------------------------------------------------------------------------------------------------
 * TeethChart Types
 * -----------------------------------------------------------------------------------------------*/

export interface ToothRenderProps {
  tooth: Tooth;
  isSelected: boolean;
  isInDragRange: boolean;
}

export interface BridgeRenderProps {
  fromId: number;
  toId: number;
  exists: boolean;
  position: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    midX: number;
    midY: number;
  };
}

export interface TeethChartProps {
  /** Width of the SVG */
  width?: number;
  /** Height of the SVG */
  height?: number;
  /** Additional class names */
  className?: string;
  /** Custom render function for each tooth */
  renderTooth?: (
    props: ToothRenderProps,
    defaultElement: React.ReactElement,
  ) => React.ReactNode;
  /** Custom render function for each bridge */
  renderBridge?: (
    props: BridgeRenderProps,
    defaultElement: React.ReactElement,
  ) => React.ReactNode;
  /** Enable drag selection */
  enableDragSelection?: boolean;
}

/* -------------------------------------------------------------------------------------------------
 * TeethPreview Types
 * -----------------------------------------------------------------------------------------------*/

export interface TeethPreviewProps {
  /** Teeth selection string (e.g., "11, [21, 23], 31") */
  teeth: string;
  /** Width of the SVG */
  width?: number;
  /** Height of the SVG */
  height?: number;
  /** Additional class names */
  className?: string;
  /** Custom render function for selected teeth */
  renderTooth?: (
    props: { tooth: Tooth; isSelected: boolean },
    defaultElement: React.ReactElement,
  ) => React.ReactNode;
  /** Custom render function for bridges */
  renderBridge?: (
    props: Omit<BridgeRenderProps, "exists">,
    defaultElement: React.ReactElement,
  ) => React.ReactNode;
}
