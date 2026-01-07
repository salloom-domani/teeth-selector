"use client";

import * as React from "react";

import { parseTeethSelection, teethData } from "../lib/teeth";
import type { TeethPreviewProps } from "../lib/types";

/* -------------------------------------------------------------------------------------------------
 * TeethPreview Component
 * -----------------------------------------------------------------------------------------------*/

const TeethPreview = React.forwardRef<SVGSVGElement, TeethPreviewProps>(
  (props, ref) => {
    const {
      teeth,
      width = 150,
      height = 250,
      className,
      renderTooth,
      renderBridge,
    } = props;

    const [refsReady, setRefsReady] = React.useState(false);
    const svgRef = React.useRef<SVGSVGElement>(null);
    const toothRefs = React.useRef<Map<number, SVGPathElement | null>>(
      new Map(),
    );

    const { selectedTeeth, bridges } = React.useMemo(
      () => parseTeethSelection(teeth),
      [teeth],
    );

    // Merge refs
    React.useImperativeHandle(ref, () => svgRef.current!);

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

    // Init SVG refs
    React.useLayoutEffect(() => {
      if (!svgRef.current) return;
      const map = new Map<number, SVGPathElement | null>();
      teethData.forEach(({ id }) => {
        map.set(id, svgRef.current!.querySelector(`#teeth-preview-${id}`));
      });
      toothRefs.current = map;
      setRefsReady(true);
    }, []);

    return (
      <svg
        ref={svgRef}
        viewBox="0 0 450 750"
        width={width}
        height={height}
        className={className}
      >
        {teethData.map((tooth) => {
          const isSelected = selectedTeeth.includes(tooth.id);

          const defaultElement = (
            <path
              key={tooth.id}
              id={`teeth-preview-${tooth.id}`}
              d={tooth.d}
              data-selected={isSelected}
            />
          );

          if (renderTooth) {
            return renderTooth({ tooth, isSelected }, defaultElement);
          }

          return defaultElement;
        })}

        <g data-bridges>
          {refsReady &&
            bridges.map((pair, i) => {
              const pos = getBridgePos(pair[0]!, pair[1]!);
              if (!pos) return null;

              const defaultElement = (
                <g key={i}>
                  <line
                    x1={pos.x1}
                    y1={pos.y1}
                    x2={pos.x2}
                    y2={pos.y2}
                    data-bridge-line
                  />
                  <circle
                    cx={pos.midX}
                    cy={pos.midY}
                    r={8}
                    data-bridge-marker
                  />
                </g>
              );

              if (renderBridge) {
                return renderBridge(
                  { fromId: pair[0]!, toId: pair[1]!, position: pos },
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

TeethPreview.displayName = "TeethPreview";

export { TeethPreview };
