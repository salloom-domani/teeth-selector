import type { Meta, StoryObj } from "@storybook/react";

import { TeethSelector, TeethChart } from "../src/components/teeth-selector";

import "./main.css";

const meta: Meta<typeof TeethSelector> = {
  title: "Components/TeethSelector",
  component: TeethSelector,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof TeethSelector>;

/* -------------------------------------------------------------------------------------------------
 * Basic Example
 * -----------------------------------------------------------------------------------------------*/

export const Basic: Story = {
  render: () => (
    <TeethSelector
      onChange={(teeth, bridges) => {
        console.log(
          "Selected teeth:",
          teeth.map((t) => t.id),
        );
        console.log("Bridges:", bridges);
      }}
    >
      {({ selectedTeeth, bridges, clearAll, selectUpper, selectLower }) => (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Select Teeth</h3>
            <p className="card-description">
              Click teeth to select, drag to select multiple
            </p>
          </div>

          <div className="flex gap-2 mb-4">
            <button className="btn" onClick={selectUpper}>
              ↑ Upper
            </button>
            <button className="btn" onClick={selectLower}>
              ↓ Lower
            </button>
            {selectedTeeth.length > 0 && (
              <button className="btn" onClick={clearAll}>
                Clear All
              </button>
            )}
          </div>

          <TeethChart
            width={300}
            height={500}
            renderTooth={({ tooth, isSelected, isInDragRange }, defaultEl) => (
              <path
                key={tooth.id}
                id={`teeth-${tooth.id}`}
                d={tooth.d}
                className={
                  isInDragRange
                    ? "tooth-in-range"
                    : isSelected
                      ? "tooth-selected"
                      : "tooth-default"
                }
                onClick={defaultEl.props.onClick}
                onMouseDown={defaultEl.props.onMouseDown}
                onMouseEnter={defaultEl.props.onMouseEnter}
              />
            )}
            renderBridge={({ fromId, toId, exists, position }, defaultEl) => (
              <g key={`${fromId}-${toId}`}>
                {exists && (
                  <line
                    x1={position.x1}
                    y1={position.y1}
                    x2={position.x2}
                    y2={position.y2}
                    className="bridge-line"
                  />
                )}
                <circle
                  cx={position.midX}
                  cy={position.midY}
                  r={8}
                  className={`bridge-button ${exists ? "bridge-button-active" : "bridge-button-default"}`}
                  onClick={defaultEl.props.children[1].props.onClick}
                />
              </g>
            )}
          />

          {selectedTeeth.length > 0 && (
            <div
              className="text-sm text-gray-500"
              style={{ marginTop: "1rem" }}
            >
              Selected: {selectedTeeth.join(", ")}
              {bridges.length > 0 && (
                <>
                  <br />
                  Bridges: {bridges.map(([a, b]) => `${a}-${b}`).join(", ")}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </TeethSelector>
  ),
};

/* -------------------------------------------------------------------------------------------------
 * With Default Selection
 * -----------------------------------------------------------------------------------------------*/

export const WithDefaultSelection: Story = {
  render: () => (
    <TeethSelector
      defaultSelectedTeeth={[11, 12, 13, 21, 22, 23]}
      defaultBridges={[
        [11, 12],
        [12, 13],
        [21, 22],
        [22, 23],
      ]}
    >
      {({ selectedTeeth, clearAll }) => (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Pre-selected Teeth</h3>
            <p className="card-description">
              Front teeth with bridges already selected
            </p>
          </div>

          {selectedTeeth.length > 0 && (
            <button className="btn mb-4" onClick={clearAll}>
              Clear All
            </button>
          )}

          <TeethChart
            width={300}
            height={500}
            renderTooth={({ tooth, isSelected }, defaultEl) => (
              <path
                key={tooth.id}
                id={`teeth-${tooth.id}`}
                d={tooth.d}
                className={isSelected ? "tooth-selected" : "tooth-default"}
                onClick={defaultEl.props.onClick}
                onMouseDown={defaultEl.props.onMouseDown}
                onMouseEnter={defaultEl.props.onMouseEnter}
              />
            )}
            renderBridge={({ fromId, toId, exists, position }, defaultEl) => (
              <g key={`${fromId}-${toId}`}>
                {exists && (
                  <line
                    x1={position.x1}
                    y1={position.y1}
                    x2={position.x2}
                    y2={position.y2}
                    className="bridge-line"
                  />
                )}
                <circle
                  cx={position.midX}
                  cy={position.midY}
                  r={8}
                  className={`bridge-button ${exists ? "bridge-button-active" : "bridge-button-default"}`}
                  onClick={defaultEl.props.children[1].props.onClick}
                />
              </g>
            )}
          />
        </div>
      )}
    </TeethSelector>
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Minimal (No Bridges)
 * -----------------------------------------------------------------------------------------------*/

export const Minimal: Story = {
  render: () => (
    <TeethSelector>
      {({ selectedTeeth }) => (
        <div className="flex flex-col items-center gap-4">
          <TeethChart
            width={250}
            height={420}
            renderTooth={({ tooth, isSelected }, defaultEl) => (
              <path
                key={tooth.id}
                id={`teeth-${tooth.id}`}
                d={tooth.d}
                style={{
                  fill: isSelected ? "#10b981" : "#f3f4f6",
                  stroke: isSelected ? "#065f46" : "#d1d5db",
                  cursor: "pointer",
                  transition: "fill 0.15s",
                }}
                onClick={defaultEl.props.onClick}
                onMouseDown={defaultEl.props.onMouseDown}
                onMouseEnter={defaultEl.props.onMouseEnter}
              />
            )}
            renderBridge={() => null}
          />
          <p className="text-sm text-gray-500">
            {selectedTeeth.length} teeth selected
          </p>
        </div>
      )}
    </TeethSelector>
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Custom Colors
 * -----------------------------------------------------------------------------------------------*/

export const CustomColors: Story = {
  render: () => (
    <TeethSelector>
      {() => (
        <TeethChart
          width={300}
          height={500}
          renderTooth={({ tooth, isSelected, isInDragRange }, defaultEl) => {
            let fill = "#1e293b";
            let stroke = "#475569";

            if (isInDragRange) {
              fill = "#7c3aed";
              stroke = "#5b21b6";
            } else if (isSelected) {
              fill = "#ec4899";
              stroke = "#be185d";
            }

            return (
              <path
                key={tooth.id}
                id={`teeth-${tooth.id}`}
                d={tooth.d}
                style={{
                  fill,
                  stroke,
                  strokeWidth: 1.5,
                  cursor: "pointer",
                  transition: "fill 0.2s, stroke 0.2s",
                }}
                onClick={defaultEl.props.onClick}
                onMouseDown={defaultEl.props.onMouseDown}
                onMouseEnter={defaultEl.props.onMouseEnter}
              />
            );
          }}
          renderBridge={({ exists, position }, defaultEl) => (
            <g key={`${position.midX}-${position.midY}`}>
              {exists && (
                <line
                  x1={position.x1}
                  y1={position.y1}
                  x2={position.x2}
                  y2={position.y2}
                  stroke="#f472b6"
                  strokeWidth={3}
                  strokeDasharray="4,2"
                />
              )}
              <circle
                cx={position.midX}
                cy={position.midY}
                r={6}
                style={{
                  fill: exists ? "#ec4899" : "#334155",
                  stroke: exists ? "#fff" : "#475569",
                  strokeWidth: exists ? 2 : 1,
                  opacity: exists ? 1 : 0,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onClick={defaultEl.props.children[1].props.onClick}
              />
            </g>
          )}
        />
      )}
    </TeethSelector>
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Disabled Drag Selection
 * -----------------------------------------------------------------------------------------------*/

export const NoDragSelection: Story = {
  render: () => (
    <TeethSelector>
      {({ selectedTeeth }) => (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Click Only</h3>
            <p className="card-description">
              Drag selection disabled - click individual teeth
            </p>
          </div>

          <TeethChart
            width={300}
            height={500}
            enableDragSelection={false}
            renderTooth={({ tooth, isSelected }, defaultEl) => (
              <path
                key={tooth.id}
                id={`teeth-${tooth.id}`}
                d={tooth.d}
                className={isSelected ? "tooth-selected" : "tooth-default"}
                onClick={defaultEl.props.onClick}
              />
            )}
            renderBridge={({ exists, position }, defaultEl) => (
              <g key={`${position.midX}-${position.midY}`}>
                {exists && (
                  <line
                    x1={position.x1}
                    y1={position.y1}
                    x2={position.x2}
                    y2={position.y2}
                    className="bridge-line"
                  />
                )}
                <circle
                  cx={position.midX}
                  cy={position.midY}
                  r={8}
                  className={`bridge-button ${exists ? "bridge-button-active" : "bridge-button-default"}`}
                  onClick={defaultEl.props.children[1].props.onClick}
                />
              </g>
            )}
          />

          <p className="text-sm text-gray-500" style={{ marginTop: "1rem" }}>
            Selected:{" "}
            {selectedTeeth.length > 0 ? selectedTeeth.join(", ") : "None"}
          </p>
        </div>
      )}
    </TeethSelector>
  ),
};
