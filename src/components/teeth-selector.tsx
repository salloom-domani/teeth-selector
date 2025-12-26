"use client";

import * as React from "react";

import {
  adjacentTeethPairs,
  getTeethInRange,
  teethData,
  type Tooth,
} from "../lib/teeth";
import type { TeethSelectorProps, TeethSelectorState } from "../lib/types";

/* -------------------------------------------------------------------------------------------------
 * Selection Reducer
 * -----------------------------------------------------------------------------------------------*/

type SelectionAction =
  | { type: "toggle-tooth"; toothId: number }
  | { type: "toggle-bridge"; fromId: number; toId: number }
  | { type: "select-upper" }
  | { type: "select-lower" }
  | { type: "clear-all" }
  | { type: "select-range"; teethIds: number[] }
  | { type: "set"; state: TeethSelectorState };

const initialState: TeethSelectorState = {
  selectedTeeth: [],
  bridges: [],
};

function selectionReducer(
  state: TeethSelectorState,
  action: SelectionAction,
): TeethSelectorState {
  switch (action.type) {
    case "toggle-tooth": {
      const exists = state.selectedTeeth.includes(action.toothId);
      const selectedTeeth = exists
        ? state.selectedTeeth.filter((id) => id !== action.toothId)
        : [...state.selectedTeeth, action.toothId];
      const bridges = exists
        ? state.bridges.filter(
            ([a, b]) => a !== action.toothId && b !== action.toothId,
          )
        : state.bridges;
      return { selectedTeeth, bridges };
    }

    case "select-range": {
      const selectedTeeth = Array.from(
        new Set([...state.selectedTeeth, ...action.teethIds]),
      );
      const consecutivePairs: number[][] = [];
      for (let i = 0; i < action.teethIds.length - 1; i++) {
        consecutivePairs.push([action.teethIds[i]!, action.teethIds[i + 1]!]);
      }
      const existing = new Set(
        state.bridges.map((b) => `${Math.min(...b)}-${Math.max(...b)}`),
      );
      const newBridges = consecutivePairs
        .filter(([a, b]) =>
          adjacentTeethPairs.some(
            ([x, y]) => (x === a && y === b) || (x === b && y === a),
          ),
        )
        .map((pair) => [Math.min(...pair), Math.max(...pair)])
        .filter((pair) => {
          const key = `${pair[0]}-${pair[1]}`;
          return !existing.has(key);
        });
      return {
        selectedTeeth,
        bridges: [...state.bridges, ...newBridges],
      };
    }

    case "select-upper": {
      const upper = teethData
        .filter((t) => t.position === "upper")
        .map((t) => t.id);
      return selectionReducer(state, { type: "select-range", teethIds: upper });
    }

    case "select-lower": {
      const lower = teethData
        .filter((t) => t.position === "lower")
        .map((t) => t.id);
      return selectionReducer(state, { type: "select-range", teethIds: lower });
    }

    case "clear-all":
      return initialState;

    case "toggle-bridge": {
      const { fromId, toId } = action;
      if (
        !state.selectedTeeth.includes(fromId) ||
        !state.selectedTeeth.includes(toId)
      ) {
        return {
          selectedTeeth: [...state.selectedTeeth, fromId, toId],
          bridges: [
            ...state.bridges,
            [Math.min(fromId, toId), Math.max(fromId, toId)],
          ],
        };
      }
      const key = (a: number, b: number) =>
        `${Math.min(a, b)}-${Math.max(a, b)}`;
      const exists = state.bridges.some(
        ([a, b]) => key(a!, b!) === key(fromId, toId),
      );
      const bridges = exists
        ? state.bridges.filter(([a, b]) => key(a!, b!) !== key(fromId, toId))
        : [...state.bridges, [Math.min(fromId, toId), Math.max(fromId, toId)]];
      return { ...state, bridges };
    }

    case "set":
      return action.state;

    default:
      return state;
  }
}

/* -------------------------------------------------------------------------------------------------
 * TeethSelectorContext
 * -----------------------------------------------------------------------------------------------*/

interface TeethSelectorContextValue {
  state: TeethSelectorState;
  dispatch: React.Dispatch<SelectionAction>;
  dragState: DragState;
  setDragState: React.Dispatch<React.SetStateAction<DragState>>;
}

const TeethSelectorContext =
  React.createContext<TeethSelectorContextValue | null>(null);

export function useTeethSelectorContext() {
  const context = React.useContext(TeethSelectorContext);
  if (!context) {
    throw new Error(
      "useTeethSelectorContext must be used within a TeethSelector",
    );
  }
  return context;
}

/* -------------------------------------------------------------------------------------------------
 * Drag State
 * -----------------------------------------------------------------------------------------------*/

interface DragState {
  start: number | null;
  current: number | null;
  teethInRange: number[];
}

const initialDragState: DragState = {
  start: null,
  current: null,
  teethInRange: [],
};

/* -------------------------------------------------------------------------------------------------
 * TeethSelector Component
 * -----------------------------------------------------------------------------------------------*/

const TeethSelector = React.forwardRef<HTMLDivElement, TeethSelectorProps>(
  (props, ref) => {
    const {
      defaultSelectedTeeth = [],
      defaultBridges = [],
      selectedTeeth: controlledSelectedTeeth,
      bridges: controlledBridges,
      onSelectionChange,
      onBridgeChange,
      onChange,
      children,
    } = props;

    const isControlled =
      controlledSelectedTeeth !== undefined || controlledBridges !== undefined;

    const [internalState, dispatch] = React.useReducer(selectionReducer, {
      selectedTeeth: defaultSelectedTeeth,
      bridges: defaultBridges,
    });

    const [dragState, setDragState] =
      React.useState<DragState>(initialDragState);

    const state: TeethSelectorState = isControlled
      ? {
          selectedTeeth: controlledSelectedTeeth ?? internalState.selectedTeeth,
          bridges: controlledBridges ?? internalState.bridges,
        }
      : internalState;

    // Notify parent of changes
    const prevStateRef = React.useRef(state);
    React.useEffect(() => {
      if (
        prevStateRef.current.selectedTeeth !== state.selectedTeeth ||
        prevStateRef.current.bridges !== state.bridges
      ) {
        const sorted = teethData
          .filter((t) => state.selectedTeeth.includes(t.id))
          .sort((a, b) => a.order - b.order);

        onSelectionChange?.(sorted);
        onBridgeChange?.(state.bridges);
        onChange?.(sorted, state.bridges);

        prevStateRef.current = state;
      }
    }, [state, onSelectionChange, onBridgeChange, onChange]);

    // Actions
    const toggleTooth = React.useCallback((toothId: number) => {
      dispatch({ type: "toggle-tooth", toothId });
    }, []);

    const toggleBridge = React.useCallback((fromId: number, toId: number) => {
      dispatch({ type: "toggle-bridge", fromId, toId });
    }, []);

    const selectUpper = React.useCallback(() => {
      dispatch({ type: "select-upper" });
    }, []);

    const selectLower = React.useCallback(() => {
      dispatch({ type: "select-lower" });
    }, []);

    const selectRange = React.useCallback((teethIds: number[]) => {
      dispatch({ type: "select-range", teethIds });
    }, []);

    const clearAll = React.useCallback(() => {
      dispatch({ type: "clear-all" });
    }, []);

    const isSelected = React.useCallback(
      (toothId: number) => state.selectedTeeth.includes(toothId),
      [state.selectedTeeth],
    );

    const hasBridge = React.useCallback(
      (fromId: number, toId: number) => {
        const key = (a: number, b: number) =>
          `${Math.min(a, b)}-${Math.max(a, b)}`;
        return state.bridges.some(
          ([a, b]) => key(a!, b!) === key(fromId, toId),
        );
      },
      [state.bridges],
    );

    const getSelectedTeethData = React.useCallback(
      () =>
        teethData
          .filter((t) => state.selectedTeeth.includes(t.id))
          .sort((a, b) => a.order - b.order),
      [state.selectedTeeth],
    );

    const renderProps = {
      ...state,
      toggleTooth,
      toggleBridge,
      selectUpper,
      selectLower,
      selectRange,
      clearAll,
      isSelected,
      hasBridge,
      getSelectedTeethData,
    };

    return (
      <TeethSelectorContext.Provider
        value={{ state, dispatch, dragState, setDragState }}
      >
        <div ref={ref}>{children(renderProps)}</div>
      </TeethSelectorContext.Provider>
    );
  },
);

TeethSelector.displayName = "TeethSelector";

/* -------------------------------------------------------------------------------------------------
 * TeethChart Component (to be used inside TeethSelector)
 * -----------------------------------------------------------------------------------------------*/

interface TeethChartProps {
  width?: number;
  height?: number;
  className?: string;
  renderTooth?: (
    props: { tooth: Tooth; isSelected: boolean; isInDragRange: boolean },
    defaultElement: React.JSX.Element,
  ) => React.ReactNode;
  renderBridge?: (
    props: {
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
    },
    defaultElement: React.JSX.Element,
  ) => React.ReactNode;
  enableDragSelection?: boolean;
}

const TeethChart = React.forwardRef<SVGSVGElement, TeethChartProps>(
  (props, ref) => {
    const {
      width = 300,
      height = 500,
      className,
      renderTooth,
      renderBridge,
      enableDragSelection = true,
    } = props;

    const { state, dispatch, dragState, setDragState } =
      useTeethSelectorContext();

    const svgRef = React.useRef<SVGSVGElement>(null);
    const toothRefs = React.useRef<Map<number, SVGPathElement | null>>(
      new Map(),
    );
    const holdRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    // Merge refs
    React.useImperativeHandle(ref, () => svgRef.current!);

    // Init SVG refs
    React.useEffect(() => {
      if (!svgRef.current) return;
      const map = new Map<number, SVGPathElement | null>();
      teethData.forEach(({ id }) => {
        map.set(id, svgRef.current!.querySelector(`#teeth-${id}`));
      });
      toothRefs.current = map;
    }, []);

    const getBridgePos = React.useCallback((a: number, b: number) => {
      const from = toothRefs.current.get(a);
      const to = toothRefs.current.get(b);
      if (!from || !to) return null;
      const boxA = from.getBBox();
      const boxB = to.getBBox();
      const x1 = boxA.x + boxA.width / 2;
      const y1 = boxA.y + boxA.height / 2;
      const x2 = boxB.x + boxB.width / 2;
      const y2 = boxB.y + boxB.height / 2;
      return { x1, y1, x2, y2, midX: (x1 + x2) / 2, midY: (y1 + y2) / 2 };
    }, []);

    // Handlers
    const handleClick = React.useCallback(
      (id: number) => {
        if (holdRef.current) clearTimeout(holdRef.current);
        dispatch({ type: "toggle-tooth", toothId: id });
      },
      [dispatch],
    );

    const handleDown = React.useCallback(
      (id: number) => {
        if (!enableDragSelection) return;
        holdRef.current = setTimeout(() => {
          setDragState({
            start: id,
            current: id,
            teethInRange: [id],
          });
        }, 100);
      },
      [enableDragSelection, setDragState],
    );

    const handleEnter = React.useCallback(
      (id: number) => {
        if (dragState.start === null) return;
        if (holdRef.current) clearTimeout(holdRef.current);
        const range = getTeethInRange(dragState.start, id);
        setDragState((prev) => ({
          ...prev,
          current: id,
          teethInRange: range,
        }));
      },
      [dragState.start, setDragState],
    );

    const handleUp = React.useCallback(() => {
      if (dragState.start === null) return;
      if (holdRef.current) clearTimeout(holdRef.current);
      if (dragState.teethInRange.length > 1) {
        dispatch({ type: "select-range", teethIds: dragState.teethInRange });
      }
      setDragState(initialDragState);
    }, [dragState, dispatch, setDragState]);

    // Touch handlers
    const handleTouchMove = React.useCallback(
      (e: React.TouchEvent) => {
        if (!enableDragSelection) return;
        const touch = e.touches[0]!;
        const element = document.elementFromPoint(touch.clientX, touch.clientY);
        if (element?.id?.startsWith("teeth-")) {
          const toothId = parseInt(element.id.replace("teeth-", ""), 10);
          if (dragState.start === null) {
            setDragState({
              start: toothId,
              current: toothId,
              teethInRange: [toothId],
            });
          }
          handleEnter(toothId);
        }
      },
      [enableDragSelection, dragState.start, handleEnter, setDragState],
    );

    return (
      <svg
        ref={svgRef}
        viewBox="0 0 450 750"
        width={width}
        height={height}
        className={className}
        style={{ touchAction: "none" }}
        onMouseUp={handleUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleUp}
      >
        {teethData.map((tooth) => {
          const isSelected = state.selectedTeeth.includes(tooth.id);
          const isInDragRange = dragState.teethInRange.includes(tooth.id);

          const defaultElement = (
            <path
              key={tooth.id}
              id={`teeth-${tooth.id}`}
              d={tooth.d}
              data-selected={isSelected}
              data-in-range={isInDragRange}
              onClick={() => handleClick(tooth.id)}
              onMouseDown={() => handleDown(tooth.id)}
              onMouseEnter={() => handleEnter(tooth.id)}
            />
          );

          if (renderTooth) {
            return renderTooth(
              { tooth, isSelected, isInDragRange },
              defaultElement,
            );
          }

          return defaultElement;
        })}

        <g data-bridges>
          {adjacentTeethPairs.map((pair, i) => {
            const pos = getBridgePos(pair[0], pair[1]);
            if (!pos) return null;

            const exists = state.bridges.some(
              ([a, b]) =>
                (a === pair[0] && b === pair[1]) ||
                (a === pair[1] && b === pair[0]),
            );

            const defaultElement = (
              <g key={i}>
                {exists && (
                  <line
                    x1={pos.x1}
                    y1={pos.y1}
                    x2={pos.x2}
                    y2={pos.y2}
                    data-bridge-line
                  />
                )}
                <circle
                  cx={pos.midX}
                  cy={pos.midY}
                  r={8}
                  data-bridge-button
                  data-exists={exists}
                  onClick={() =>
                    dispatch({
                      type: "toggle-bridge",
                      fromId: pair[0],
                      toId: pair[1],
                    })
                  }
                />
              </g>
            );

            if (renderBridge) {
              return renderBridge(
                { fromId: pair[0], toId: pair[1], exists, position: pos },
                defaultElement,
              );
            }

            return defaultElement;
          })}
        </g>
      </svg>
    );
  },
);

TeethChart.displayName = "TeethChart";

export { TeethSelector, TeethChart };
