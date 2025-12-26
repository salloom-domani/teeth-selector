import type { Meta, StoryObj } from "@storybook/react";

import { TeethPreview } from "../src/components/teeth-preview";

import "./main.css";

const meta: Meta<typeof TeethPreview> = {
  title: "Components/TeethPreview",
  component: TeethPreview,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    teeth: {
      control: "text",
      description: "Teeth selection string",
    },
    width: {
      control: { type: "range", min: 100, max: 400, step: 10 },
    },
    height: {
      control: { type: "range", min: 150, max: 600, step: 10 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof TeethPreview>;

/* -------------------------------------------------------------------------------------------------
 * Basic Preview
 * -----------------------------------------------------------------------------------------------*/

export const Basic: Story = {
  args: {
    teeth: "11, 21, 31, 41",
    width: 150,
    height: 250,
  },
  render: (args) => (
    <TeethPreview
      {...args}
      renderTooth={({ tooth, isSelected }) => (
        <path
          key={tooth.id}
          id={`teeth-preview-${tooth.id}`}
          d={tooth.d}
          style={{
            fill: isSelected ? "#fbbf24" : "#fff",
            stroke: isSelected ? "#4b5563" : "#9ca3af",
          }}
        />
      )}
    />
  ),
};

/* -------------------------------------------------------------------------------------------------
 * With Bridges
 * -----------------------------------------------------------------------------------------------*/

export const WithBridges: Story = {
  args: {
    teeth: "[11, 13], [21, 23], [31, 33]",
    width: 150,
    height: 250,
  },
  render: (args) => (
    <TeethPreview
      {...args}
      renderTooth={({ tooth, isSelected }) => (
        <path
          key={tooth.id}
          id={`teeth-preview-${tooth.id}`}
          d={tooth.d}
          style={{
            fill: isSelected ? "#fbbf24" : "#fff",
            stroke: isSelected ? "#4b5563" : "#9ca3af",
          }}
        />
      )}
      renderBridge={({ position }) => (
        <g key={`${position.midX}-${position.midY}`}>
          <line
            x1={position.x1}
            y1={position.y1}
            x2={position.x2}
            y2={position.y2}
            stroke="#ff6b6b"
            strokeWidth={6}
            strokeDasharray="6,4"
          />
          <circle
            cx={position.midX}
            cy={position.midY}
            r={6}
            fill="#3b82f6"
            stroke="#fff"
            strokeWidth={2}
          />
        </g>
      )}
    />
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Full Upper Arch
 * -----------------------------------------------------------------------------------------------*/

export const FullUpperArch: Story = {
  args: {
    teeth: "[18, 28]",
    width: 200,
    height: 330,
  },
  render: (args) => (
    <TeethPreview
      {...args}
      renderTooth={({ tooth, isSelected }) => (
        <path
          key={tooth.id}
          id={`teeth-preview-${tooth.id}`}
          d={tooth.d}
          style={{
            fill: isSelected ? "#10b981" : "#f3f4f6",
            stroke: isSelected ? "#065f46" : "#d1d5db",
          }}
        />
      )}
      renderBridge={({ position }) => (
        <line
          key={`${position.midX}-${position.midY}`}
          x1={position.x1}
          y1={position.y1}
          x2={position.x2}
          y2={position.y2}
          stroke="#10b981"
          strokeWidth={3}
        />
      )}
    />
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Mixed Selection
 * -----------------------------------------------------------------------------------------------*/

export const MixedSelection: Story = {
  args: {
    teeth: "18, 17, [14, 12], 21, [24, 26], 36, [44, 46]",
    width: 180,
    height: 300,
  },
  render: (args) => (
    <TeethPreview
      {...args}
      renderTooth={({ tooth, isSelected }) => (
        <path
          key={tooth.id}
          id={`teeth-preview-${tooth.id}`}
          d={tooth.d}
          style={{
            fill: isSelected ? "#8b5cf6" : "#faf5ff",
            stroke: isSelected ? "#5b21b6" : "#c4b5fd",
          }}
        />
      )}
      renderBridge={({ position }) => (
        <g key={`${position.midX}-${position.midY}`}>
          <line
            x1={position.x1}
            y1={position.y1}
            x2={position.x2}
            y2={position.y2}
            stroke="#a78bfa"
            strokeWidth={4}
            strokeDasharray="5,3"
          />
          <circle
            cx={position.midX}
            cy={position.midY}
            r={5}
            fill="#8b5cf6"
            stroke="#fff"
            strokeWidth={1.5}
          />
        </g>
      )}
    />
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Large Size
 * -----------------------------------------------------------------------------------------------*/

export const LargeSize: Story = {
  args: {
    teeth: "[11, 21], [31, 41]",
    width: 300,
    height: 500,
  },
  render: (args) => (
    <TeethPreview
      {...args}
      renderTooth={({ tooth, isSelected }) => (
        <path
          key={tooth.id}
          id={`teeth-preview-${tooth.id}`}
          d={tooth.d}
          style={{
            fill: isSelected ? "#f97316" : "#fff7ed",
            stroke: isSelected ? "#c2410c" : "#fdba74",
          }}
        />
      )}
      renderBridge={({ position }) => (
        <g key={`${position.midX}-${position.midY}`}>
          <line
            x1={position.x1}
            y1={position.y1}
            x2={position.x2}
            y2={position.y2}
            stroke="#fb923c"
            strokeWidth={5}
          />
        </g>
      )}
    />
  ),
};

/* -------------------------------------------------------------------------------------------------
 * Thumbnail Size
 * -----------------------------------------------------------------------------------------------*/

export const Thumbnail: Story = {
  args: {
    teeth: "[11, 23], [31, 43]",
    width: 80,
    height: 130,
  },
  render: (args) => (
    <div className="flex gap-4">
      <TeethPreview
        {...args}
        renderTooth={({ tooth, isSelected }) => (
          <path
            key={tooth.id}
            id={`teeth-preview-${tooth.id}`}
            d={tooth.d}
            style={{
              fill: isSelected ? "#3b82f6" : "#f1f5f9",
              stroke: isSelected ? "#1d4ed8" : "#cbd5e1",
            }}
          />
        )}
        renderBridge={({ position }) => (
          <line
            key={`${position.midX}-${position.midY}`}
            x1={position.x1}
            y1={position.y1}
            x2={position.x2}
            y2={position.y2}
            stroke="#3b82f6"
            strokeWidth={2}
          />
        )}
      />
      <TeethPreview
        {...args}
        teeth="[14, 16], [34, 36]"
        renderTooth={({ tooth, isSelected }) => (
          <path
            key={tooth.id}
            id={`teeth-preview-${tooth.id}`}
            d={tooth.d}
            style={{
              fill: isSelected ? "#ef4444" : "#fef2f2",
              stroke: isSelected ? "#b91c1c" : "#fca5a5",
            }}
          />
        )}
        renderBridge={({ position }) => (
          <line
            key={`${position.midX}-${position.midY}`}
            x1={position.x1}
            y1={position.y1}
            x2={position.x2}
            y2={position.y2}
            stroke="#ef4444"
            strokeWidth={2}
          />
        )}
      />
      <TeethPreview
        {...args}
        teeth="11, 21, 31, 41"
        renderTooth={({ tooth, isSelected }) => (
          <path
            key={tooth.id}
            id={`teeth-preview-${tooth.id}`}
            d={tooth.d}
            style={{
              fill: isSelected ? "#22c55e" : "#f0fdf4",
              stroke: isSelected ? "#15803d" : "#86efac",
            }}
          />
        )}
      />
    </div>
  ),
};
